# Mimiclaw Workforce Skill (Outer-Level)

This document is the top-level runnable skill spec for OpenClaw to deploy and operate Mimiclaw.

Goal:
1. Install and run `mimiclaw-ws` relay.
2. Download matching `mimiclaw` binary for current OS/arch.
3. Download and extract default worker workspace template.
4. Create and run multiple worker agents with independent workspaces.
5. Register all workers into relay via `worker_ws`.
6. Manage workers through relay WS + `/api` admin endpoints.

---

## 1) Required Inputs (must ask user if missing)

Collect before deployment:

1. Relay settings:
- `relay_host` (default suggest: `127.0.0.1`)
- `relay_port` (default suggest: `8787`)
- `relay_authkey` (required)

2. Model settings for workers:
- `model_name` (example: `openrouter-auto`)
- `model_id` (example: `openrouter/auto`)
- `model_api_key` (required)
- `model_api_base` (router/base URL; required if provider needs it)

3. Worker plan:
- list of workers:
  - `worker_name`
  - `worker_tags[]` (at least 1 tag)
  - optional `gateway_port` (if missing, auto-allocate)

4. Paths:
- `base_dir` for deployment (example: `/opt/mimiclaw` or `C:\mimiclaw`)

Never fabricate any API keys or router URL.

---

## 2) Directory Layout (recommended)

```text
<base_dir>/
  relay/
  bin/
    mimiclaw-<os>-<arch>[.exe]
  workers/
    <worker-1>/
      config.json
      workspace/
      worker_ws_identity.json
      logs/
    <worker-2>/
      config.json
      workspace/
      worker_ws_identity.json
      logs/
```

Rules:
1. One worker = one workspace dir.
2. Never share `worker_ws_identity.json` across workers.
3. Each worker must have unique `gateway.port`.

---

## 3) Install and Start Relay

Run:

```bash
npm install -g mimiclaw-ws
mimiclaw-ws --port 8787 --authkey <relay_authkey>
```

Health check:

```bash
curl "http://127.0.0.1:8787/api/health"
```

Expected:
- HTTP 200
- JSON has `service`, `active_connections`, `relay_home`.

Notes:
- Admin panel is served on same port: `http://127.0.0.1:8787/`
- Admin data APIs use `/api/*`

---

## 4) Download Latest mimiclaw Binary (OS/ARCH aware)

Release source:
- Page: `https://github.com/Mimiclaw/mimiclaw/releases/latest`
- API: `https://api.github.com/repos/Mimiclaw/mimiclaw/releases/latest`

Asset naming:
1. Linux/macOS: `mimiclaw-<os>-<arch>`
2. Windows: `mimiclaw-windows-<arch>.exe`

### 4.1 Linux/macOS script

```bash
set -euo pipefail
OS="$(uname -s | tr '[:upper:]' '[:lower:]')"
ARCH_RAW="$(uname -m)"
case "$ARCH_RAW" in
  x86_64|amd64) ARCH="amd64" ;;
  aarch64|arm64) ARCH="arm64" ;;
  riscv64) ARCH="riscv64" ;;
  loongarch64|loong64) ARCH="loong64" ;;
  *) echo "Unsupported arch: $ARCH_RAW" >&2; exit 1 ;;
esac
case "$OS" in
  linux) ASSET="mimiclaw-linux-$ARCH" ;;
  darwin) ASSET="mimiclaw-darwin-$ARCH" ;;
  *) echo "Unsupported OS: $OS" >&2; exit 1 ;;
esac
URL="$(ASSET="$ASSET" curl -fsSL https://api.github.com/repos/Mimiclaw/mimiclaw/releases/latest | python - <<'PY'
import json,sys,os
j=json.load(sys.stdin)
asset=os.environ["ASSET"]
for a in j.get("assets",[]):
    if a.get("name")==asset:
        print(a["browser_download_url"])
        break
else:
    raise SystemExit(f"asset not found: {asset}")
PY
)"
mkdir -p ./bin
curl -fL "$URL" -o "./bin/$ASSET"
chmod +x "./bin/$ASSET"
echo "Downloaded ./bin/$ASSET"
```

### 4.2 Windows PowerShell script

```powershell
$release = Invoke-RestMethod https://api.github.com/repos/Mimiclaw/mimiclaw/releases/latest
$archRaw = $env:PROCESSOR_ARCHITECTURE.ToLower()
$arch = switch ($archRaw) {
  "amd64" { "amd64" }
  "arm64" { "arm64" }
  default { throw "Unsupported arch: $archRaw" }
}
$assetName = "mimiclaw-windows-$arch.exe"
$asset = $release.assets | Where-Object { $_.name -eq $assetName } | Select-Object -First 1
if (-not $asset) { throw "Asset not found: $assetName" }
New-Item -ItemType Directory -Force -Path .\bin | Out-Null
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile ".\bin\$assetName"
Write-Output "Downloaded .\bin\$assetName"
```

---

## 5) Download and Extract Standard Template

Template URL:
- `https://github.com/Mimiclaw/mimiclaw/releases/download/0.1/default-config.tar.gz`

Extract per worker directory:

```bash
mkdir -p "<base_dir>/workers/<worker_name>"
curl -fL https://github.com/Mimiclaw/mimiclaw/releases/download/0.1/default-config.tar.gz -o /tmp/default-config.tar.gz
tar -xzf /tmp/default-config.tar.gz -C "<base_dir>/workers/<worker_name>"
```

Expected:
- `config.json`
- `workspace/` containing default docs and skills.

---

## 6) Patch `config.json` for each worker

For each worker config file `<worker_dir>/config.json`, patch:

1. Workspace path:
- `agents.defaults.workspace = "<worker_dir>/workspace"`

2. Worker WS channel:
- `channels.worker_ws.enabled = true`
- `channels.worker_ws.address = "ws://<relay_host>:<relay_port>/ws"`
- `channels.worker_ws.role = "employee"`
- `channels.worker_ws.name = "<worker_name>"`
- `channels.worker_ws.tags = ["tag1","tag2"]`
- `channels.worker_ws.authkey = "<relay_authkey>"`
- `channels.worker_ws.identity_file = "<worker_dir>/worker_ws_identity.json"`
- `channels.worker_ws.reconnect_interval = 5`
- `channels.worker_ws.ping_interval = 15`

3. Model credentials:
- Ensure one valid `model_list` entry:
  - `model_name = <model_name>`
  - `model = <model_id>`
  - `api_key = <model_api_key>`
  - `api_base = <model_api_base>` (if required)

4. Agent default model:
- `agents.defaults.model_name = "<model_name>"`

5. Gateway port:
- `gateway.port = <unique_port>`

### 6.1 Minimal worker patch example

```json
{
  "agents": {
    "defaults": {
      "workspace": "/path/to/worker/workspace",
      "model_name": "openrouter-auto"
    }
  },
  "channels": {
    "worker_ws": {
      "enabled": true,
      "address": "ws://127.0.0.1:8787/ws",
      "role": "employee",
      "name": "Researcher-1",
      "tags": ["research", "risk"],
      "authkey": "your-secret",
      "identity_file": "/path/to/worker/worker_ws_identity.json",
      "reconnect_interval": 5,
      "ping_interval": 15
    }
  },
  "gateway": {
    "host": "127.0.0.1",
    "port": 18790
  }
}
```

If `model_api_key` or `model_api_base` is missing, stop and ask user.

---

## 7) Start Worker Gateway Processes

Linux/macOS:

```bash
./bin/mimiclaw-<os>-<arch> gateway -c "<worker_dir>/config.json"
```

Windows:

```powershell
.\bin\mimiclaw-windows-<arch>.exe gateway -c "<worker_dir>\config.json"
```

Start one process per worker.

---

## 8) Verify Workforce Registration

Read-only checks:

```bash
curl "http://127.0.0.1:8787/api/admin/workforce"
curl "http://127.0.0.1:8787/api/admin/communications?limit=20"
```

Expected:
1. Every worker appears under `employees`.
2. `name/tags` match expected metadata.
3. No worker in banned state unless explicitly banned.

---

## 9) Boss (OpenClaw) WS Connection

Boss endpoint:
- `ws://<relay_host>:<relay_port>/ws`

Boss auth packet:

```json
{
  "type": "auth",
  "role": "boss",
  "authkey": "<relay_authkey>"
}
```

After `auth_ok`, OpenClaw can:
1. Route tasks via `type=message`.
2. Track delivery via `delivery_ack`.
3. Observe topology + logs via `/api/admin/*`.

---

## 10) Scale and Lifecycle Operations

To add worker:
1. New worker directory.
2. Extract template.
3. Patch config with unique metadata and port.
4. Start new gateway process.
5. Verify in `/api/admin/workforce`.

To replace worker:
1. Stop old process.
2. Provision new workspace/config.
3. Start replacement process.
4. Verify new worker status.

To ban worker:
```bash
curl -X POST "http://127.0.0.1:8787/api/employees/<employee_id>/ban?authkey=<relay_authkey>"
```

To unban:
```bash
curl -X DELETE "http://127.0.0.1:8787/api/employees/<employee_id>/ban?authkey=<relay_authkey>"
```

---

## 11) Failure Handling Playbook

1. Relay down:
- Restart relay first.
- Re-check `/api/health`.

2. Worker not registering:
- Check `channels.worker_ws.enabled`.
- Check `address` ends with `/ws`.
- Check worker logs for auth error.

3. Auth failures:
- Verify worker `authkey` equals relay `--authkey`.
- Verify `name` non-empty and `tags` non-empty.

4. Duplicate identity conflict:
- If close code `4000` appears, another process reused same identity.
- Ensure unique `identity_file` per worker.

5. Gateway startup fails:
- Check port collisions in `gateway.port`.
- Check model credentials.

6. No message delivery:
- Use `/api/admin/communications` and inspect `delivery.failed.reason`:
  - `target_not_found`
  - `target_banned`
  - `target_offline`

---

## 12) Safety and Execution Constraints

1. Start relay before any workers.
2. Keep one workspace per worker.
3. Keep one identity file per worker.
4. Never invent API keys.
5. Ask user whenever required credentials are absent.
6. Apply deterministic config patches and re-validate final JSON.

---

## 13) Quick Runbook (Condensed)

1. `npm install -g mimiclaw-ws`
2. `mimiclaw-ws --port 8787 --authkey <key>`
3. Download latest `mimiclaw-<os>-<arch>[.exe]` from release
4. Download/extract `default-config.tar.gz` per worker
5. Patch each `config.json` (`worker_ws`, model credentials, workspace path, gateway port)
6. Run `gateway -c <config>` per worker
7. Validate via `/api/admin/workforce`

