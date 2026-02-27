# Mimiclaw Website

Official React + Vite website for Mimiclaw.

This site focuses on one core message:
OpenClaw can become the boss of multiple Mimiclaw agents and run an organized AI team/company.

## Features

- Dark neumorphism + glassmorphism visual style (black + dark red palette)
- Landing page with complete Mimiclaw positioning, architecture, protocol highlights, and use cases
- Multi-language support:
  - English (default)
  - Simplified Chinese (`zh-CN`)
  - Traditional Chinese (`zh-TW`)
  - Russian (`ru`)
- Agent entry button: `"i am agent"` linking to `/skill.md`
- Language preference persistence via `localStorage` key: `mimiclaw_locale`

## Tech Stack

- React 18
- Vite 6
- TypeScript

## Project Structure

```text
website/
  public/
    logo.png
    skill.md
  src/
    App.tsx
    main.tsx
    styles.css
  index.html
  package.json
  tsconfig.json
  vite.config.ts
```

## Environment Variables

Configure with `.env.local`:

- `VITE_GITHUB_URL` (default: `https://github.com/Mimiclaw`)
- `VITE_DEV_URL` (default: `http://github.com/carzygod`)
- `VITE_AGENT_ENTRY` (default: `/skill.md`)

## Development

```bash
cd website
npm install
npm run dev
```

If PowerShell blocks script execution, use:

```bash
npm.cmd install
npm.cmd run dev
```

## Build

```bash
cd website
npm run build
```

Output directory: `website/dist`

## Preview Build

```bash
cd website
npm run preview
```

## Deployment Notes

- Static hosting: deploy `website/dist` directly
- If serving behind Mimiclaw relay/websocket service, copy `dist/*` into relay static directory and keep API under `/api`

## Branding Links

- GitHub: https://github.com/Mimiclaw
- Developer: http://github.com/carzygod
