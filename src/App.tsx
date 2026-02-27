import { useEffect, useMemo, useState } from "react";

type Locale = "en" | "zh-CN" | "zh-TW" | "ru";

type Copy = {
  nav: {
    features: string;
    architecture: string;
    protocol: string;
    agent: string;
  };
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  ctaGithub: string;
  ctaDev: string;
  ctaAgent: string;
  quickFacts: Array<{ label: string; value: string }>;
  sectionFeatures: string;
  features: Array<{ title: string; body: string }>;
  sectionArchitecture: string;
  architecture: Array<{ title: string; body: string }>;
  sectionProtocol: string;
  protocol: string[];
  sectionUseCases: string;
  useCases: string[];
  footer: string;
};

const I18N: Record<Locale, Copy> = {
  en: {
    nav: { features: "Features", architecture: "Architecture", protocol: "Protocol", agent: "i am agent" },
    badge: "Build Your AI Workforce",
    title: "Make OpenClaw the Boss of Many Mimiclaw Agents",
    subtitle: "From one assistant to an organized AI company.",
    description:
      "Mimiclaw is the workforce layer for OpenClaw. It creates autonomous employees, executes in parallel, supervises health, and keeps approval boundaries centralized.",
    ctaGithub: "GitHub",
    ctaDev: "Developer",
    ctaAgent: "i am agent",
    quickFacts: [
      { label: "Supervisor", value: "OpenClaw" },
      { label: "Workers", value: "Isolated Mimiclaw processes" },
      { label: "Transport", value: "Structured local WebSocket" },
      { label: "Security", value: "Boss-only signing authority" }
    ],
    sectionFeatures: "Core Capabilities",
    features: [
      { title: "Build Teams Fast", body: "Create researcher, coder, analyst, and operator roles with independent memory, tools, and workspaces." },
      { title: "Parallel by Default", body: "Workers run concurrently with controllable limits. OpenClaw can replace or reassign workers as priorities shift." },
      { title: "Full Observability", body: "Track topology, progress checkpoints, communication logs, and approval events from one control plane." },
      { title: "Approval Boundaries", body: "Workers can propose asset actions, but signatures stay centralized to user-approved control." }
    ],
    sectionArchitecture: "How It Works",
    architecture: [
      { title: "1. OpenClaw as CEO", body: "OpenClaw owns strategy, model routing, and governance." },
      { title: "2. Workforce Isolation", body: "Each worker is isolated, replaceable, and non-recursive to keep hierarchy stable." },
      { title: "3. Structured Messaging", body: "Task, progress, result, and asset request flows are explicit JSON protocol events." },
      { title: "4. Lifecycle Control", body: "Create, delete, assign, broadcast, inspect logs, and monitor health programmatically." }
    ],
    sectionProtocol: "Protocol Highlights",
    protocol: [
      "Task envelopes include task_id, priority, goal, tool boundaries, and approval flags.",
      "Progress events include status, progress percentage, and phase message.",
      "Result events return deterministic completion payloads.",
      "Asset requests are escalated without delegated signing rights.",
      "Health depends on process, heartbeat, and valid self-report."
    ],
    sectionUseCases: "Designed For",
    useCases: [
      "Autonomous AI teams and self-operating companies",
      "Parallel research and code generation pipelines",
      "DAO and workflow operations",
      "Trading assistants with strict approval gates",
      "Continuous security auditing"
    ],
    footer: "Mimiclaw shifts AI from tool-calling to organized digital labor."
  },
  "zh-CN": {
    nav: { features: "特性", architecture: "架构", protocol: "协议", agent: "i am agent" },
    badge: "Build Your AI Workforce",
    title: "让 OpenClaw 成为多个 Mimiclaw Agent 的老板",
    subtitle: "从单一助手，升级为可组织的 AI 公司。",
    description:
      "Mimiclaw 是 OpenClaw 的 Workforce Layer，用于创建自治员工、并行执行任务、监督健康状态，并将审批权集中在老板侧。",
    ctaGithub: "GitHub",
    ctaDev: "开发者",
    ctaAgent: "i am agent",
    quickFacts: [
      { label: "主管核心", value: "OpenClaw" },
      { label: "员工形态", value: "隔离的 Mimiclaw 进程" },
      { label: "通信方式", value: "结构化本地 WebSocket" },
      { label: "安全策略", value: "仅老板拥有签名权" }
    ],
    sectionFeatures: "核心能力",
    features: [
      { title: "快速组建团队", body: "按角色创建研究员、程序员、分析师、操作员，每个员工拥有独立工作空间与能力。"},
      { title: "原生并行", body: "员工并发执行，支持并发上限和动态重分配。" },
      { title: "全链路可观测", body: "统一查看拓扑、进度、通信日志与审批事件。" },
      { title: "审批边界", body: "员工可提案资产动作，但签名权始终集中在老板侧。" }
    ],
    sectionArchitecture: "工作方式",
    architecture: [
      { title: "1. OpenClaw 作为 CEO", body: "负责策略、路由与治理控制。" },
      { title: "2. 员工隔离", body: "每个员工独立、可替换、不可递归扩张。" },
      { title: "3. 结构化通信", body: "任务、进度、结果、资产请求均为标准 JSON 事件。" },
      { title: "4. 生命周期管理", body: "支持创建、删除、分配、广播、日志与健康检查。" }
    ],
    sectionProtocol: "协议亮点",
    protocol: [
      "任务协议包含 task_id、优先级、目标与审批标记。",
      "进度协议包含状态、百分比和阶段信息。",
      "结果协议提供结构化完成数据。",
      "资产请求协议用于审批升级，不下放签名权限。",
      "健康模型依赖进程、心跳和自检有效性。"
    ],
    sectionUseCases: "适用场景",
    useCases: ["自治 AI 团队", "并行研究与代码流水线", "DAO 运营自动化", "带审批边界的交易助手", "持续安全审计"],
    footer: "Mimiclaw 让 AI 从工具调用升级为组织化数字劳动力。"
  },
  "zh-TW": {
    nav: { features: "特性", architecture: "架構", protocol: "協議", agent: "i am agent" },
    badge: "Build Your AI Workforce",
    title: "讓 OpenClaw 成為多個 Mimiclaw Agent 的老闆",
    subtitle: "從單一助手，升級為可組織的 AI 公司。",
    description:
      "Mimiclaw 是 OpenClaw 的 Workforce Layer，用於建立自治員工、平行執行任務、監督健康狀態，並將審批權集中於老闆端。",
    ctaGithub: "GitHub",
    ctaDev: "開發者",
    ctaAgent: "i am agent",
    quickFacts: [
      { label: "主管核心", value: "OpenClaw" },
      { label: "員工形態", value: "隔離的 Mimiclaw 行程" },
      { label: "通訊方式", value: "結構化本地 WebSocket" },
      { label: "安全策略", value: "僅老闆擁有簽名權" }
    ],
    sectionFeatures: "核心能力",
    features: [
      { title: "快速組建團隊", body: "依角色建立研究員、程式員、分析師、操作員，每位員工皆為獨立工作單元。"},
      { title: "原生平行", body: "員工可同時執行，支援並發上限與動態調度。" },
      { title: "全鏈路可觀測", body: "集中檢視拓撲、進度、通訊記錄與審批事件。" },
      { title: "審批邊界", body: "員工可提案資產操作，但簽名權不下放。" }
    ],
    sectionArchitecture: "運作方式",
    architecture: [
      { title: "1. OpenClaw 作為 CEO", body: "負責策略、路由與治理。" },
      { title: "2. 員工隔離", body: "員工可替換、可銷毀，不允許遞迴擴張。" },
      { title: "3. 結構化通訊", body: "任務、進度、結果、資產請求皆為標準 JSON 事件。" },
      { title: "4. 生命週期管理", body: "可程式化管理建立、刪除、派工、廣播與監控。" }
    ],
    sectionProtocol: "協議亮點",
    protocol: [
      "任務協議含 task_id、優先級、目標、審批旗標。",
      "進度協議含狀態、百分比與階段訊息。",
      "結果協議輸出結構化完成資料。",
      "資產請求採審批升級，不委派簽名權。",
      "健康模型依賴行程、心跳與自檢有效性。"
    ],
    sectionUseCases: "適用場景",
    useCases: ["自治 AI 團隊", "平行研究與程式流水線", "DAO 營運自動化", "具審批邊界的交易助手", "持續安全稽核"],
    footer: "Mimiclaw 讓 AI 從工具呼叫升級為組織化數位勞動。"
  },
  ru: {
    nav: { features: "Возможности", architecture: "Архитектура", protocol: "Протокол", agent: "i am agent" },
    badge: "Build Your AI Workforce",
    title: "Сделайте OpenClaw руководителем команды Mimiclaw",
    subtitle: "От одного ассистента к организованной AI-компании.",
    description:
      "Mimiclaw — workforce-слой OpenClaw для автономных сотрудников, параллельного исполнения, контроля здоровья и централизованных approval-границ.",
    ctaGithub: "GitHub",
    ctaDev: "Разработчик",
    ctaAgent: "i am agent",
    quickFacts: [
      { label: "Супервизор", value: "OpenClaw" },
      { label: "Сотрудники", value: "Изолированные процессы Mimiclaw" },
      { label: "Транспорт", value: "Локальный структурированный WebSocket" },
      { label: "Безопасность", value: "Подпись только у босса" }
    ],
    sectionFeatures: "Ключевые возможности",
    features: [
      { title: "Быстрый запуск команды", body: "Поднимайте исследователей, кодеров, аналитиков и операторов как независимых исполнителей." },
      { title: "Параллелизм по умолчанию", body: "Сотрудники работают одновременно с лимитами и управляемым перераспределением." },
      { title: "Наблюдаемость", body: "Топология, прогресс, коммуникации и approval-события в единой плоскости." },
      { title: "Границы одобрения", body: "Сотрудники предлагают asset-действия, но подпись не делегируется." }
    ],
    sectionArchitecture: "Как работает",
    architecture: [
      { title: "1. OpenClaw как CEO", body: "Стратегия, маршрутизация и контроль остаются у OpenClaw." },
      { title: "2. Изоляция сотрудников", body: "Каждый сотрудник изолирован, заменяем и не создает рекурсивную иерархию." },
      { title: "3. Структурированная связь", body: "Task/Progress/Result/Asset — типизированные JSON-события." },
      { title: "4. Lifecycle-контроль", body: "Создание, удаление, назначение, broadcast, логи и health-мониторинг." }
    ],
    sectionProtocol: "Ключевые пункты протокола",
    protocol: [
      "Task: task_id, priority, goal, tool boundaries, approval flags.",
      "Progress: status, percentage, message.",
      "Result: структурированное завершение.",
      "Asset request: эскалация без делегирования подписи.",
      "Health: process + heartbeat + valid self-report."
    ],
    sectionUseCases: "Подходит для",
    useCases: ["Автономных AI-компаний", "Параллельных R&D/код-пайплайнов", "DAO-операций", "Трейдинг-ассистентов с approval", "Непрерывного аудита безопасности"],
    footer: "Mimiclaw переводит AI от tool-calling к организованному цифровому труду."
  }
};

const LOCALE_LABEL: Record<Locale, string> = {
  en: "English",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  ru: "Русский"
};

function App() {
  const githubUrl = import.meta.env.VITE_GITHUB_URL || "https://github.com/Mimiclaw";
  const devUrl = import.meta.env.VITE_DEV_URL || "http://github.com/carzygod";
  const agentUrl = import.meta.env.VITE_AGENT_ENTRY || "/skill.md";

  const [locale, setLocale] = useState<Locale>(() => {
    const saved = localStorage.getItem("mimiclaw_locale");
    if (saved === "en" || saved === "zh-CN" || saved === "zh-TW" || saved === "ru") {
      return saved;
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("mimiclaw_locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const copy = useMemo(() => I18N[locale], [locale]);

  return (
    <div className="page">
      <div className="bg-aurora" />
      <header className="topbar glass">
        <div className="brand">
          <img src="/logo.png" alt="Mimiclaw logo" />
          <span>Mimiclaw</span>
        </div>
        <nav>
          <a href="#features">{copy.nav.features}</a>
          <a href="#architecture">{copy.nav.architecture}</a>
          <a href="#protocol">{copy.nav.protocol}</a>
          <a href={agentUrl} target="_blank" rel="noreferrer">
            {copy.nav.agent}
          </a>
        </nav>
        <div className="lang-switch">
          {(Object.keys(LOCALE_LABEL) as Locale[]).map((key) => (
            <button key={key} type="button" className={key === locale ? "active" : ""} onClick={() => setLocale(key)}>
              {LOCALE_LABEL[key]}
            </button>
          ))}
        </div>
      </header>

      <main>
        <section className="hero reveal">
          <span className="badge">{copy.badge}</span>
          <h1>{copy.title}</h1>
          <h2>{copy.subtitle}</h2>
          <p>{copy.description}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={githubUrl} target="_blank" rel="noreferrer">
              {copy.ctaGithub}
            </a>
            <a className="btn btn-secondary" href={devUrl} target="_blank" rel="noreferrer">
              {copy.ctaDev}
            </a>
            <a className="btn btn-ghost" href={agentUrl} target="_blank" rel="noreferrer">
              {copy.ctaAgent}
            </a>
          </div>
          <div className="facts-grid">
            {copy.quickFacts.map((fact, idx) => (
              <article
                key={fact.label}
                className="fact-card neu reveal"
                style={{ animationDelay: `${0.1 * idx + 0.12}s` }}
              >
                <strong>{fact.label}</strong>
                <span>{fact.value}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="features" className="content-section reveal" style={{ animationDelay: "0.24s" }}>
          <h3>{copy.sectionFeatures}</h3>
          <div className="card-grid">
            {copy.features.map((item, idx) => (
              <article key={item.title} className="glass card reveal" style={{ animationDelay: `${0.08 * idx + 0.28}s` }}>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="architecture" className="content-section reveal" style={{ animationDelay: "0.34s" }}>
          <h3>{copy.sectionArchitecture}</h3>
          <div className="card-grid">
            {copy.architecture.map((item, idx) => (
              <article key={item.title} className="glass card reveal" style={{ animationDelay: `${0.08 * idx + 0.38}s` }}>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="protocol" className="content-section reveal" style={{ animationDelay: "0.46s" }}>
          <h3>{copy.sectionProtocol}</h3>
          <div className="panel glass">
            {copy.protocol.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>

        <section className="content-section reveal" style={{ animationDelay: "0.54s" }}>
          <h3>{copy.sectionUseCases}</h3>
          <div className="panel glass">
            {copy.useCases.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>
      </main>

      <footer className="glass">
        <p>{copy.footer}</p>
      </footer>
    </div>
  );
}

export default App;

