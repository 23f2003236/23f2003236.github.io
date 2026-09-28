/**
 * Verified site data for Rohan Kumar's portfolio.
 * Every fact, link and metric below was verified against the public
 * GitHub repositories (READMEs + repo metadata) on 2026-09-28.
 * Nothing here is fabricated or embellished.
 */

export const site = {
  name: "Rohan Kumar",
  role: "AI/ML Engineer · Full-Stack Developer",
  // Hero headline — engineering-oriented positioning, set as two display lines.
  positioning: ["AI / ML Engineering", "Full-Stack Systems"],
  statement:
    "I build intelligent software systems from problem → architecture → implementation → deployment.",
  // Flip to true to render the availability indicator in the hero.
  availability: false,
  avatar: "/avatar.png",
  email: "rohanobroy17@gmail.com",
  links: {
    github: "https://github.com/23f2003236",
    linkedin: "https://www.linkedin.com/in/rohan-k-066b36410/",
    kaggle: "https://www.kaggle.com/lukerohan",
    email: "mailto:rohanobroy17@gmail.com",
  },
  education: {
    school: "Indian Institute of Technology Madras",
    degree: "B.S. Data Science & Applications",
    status: "3rd-year student",
  },
  resumePath: "/rohan-kumar-resume.pdf",
} as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "approach", label: "Approach" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

export type StackGroup = {
  title: string;
  items: string[];
  note: string;
};

export const stackGroups: StackGroup[] = [
  {
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Java"],
    note: "Primary: Python & TypeScript",
  },
  {
    title: "ML / AI",
    items: [
      "PyTorch",
      "scikit-learn",
      "Hugging Face Transformers",
      "LangChain",
      "NVIDIA NIM",
      "Weights & Biases",
      "Gradio",
    ],
    note: "From-scratch nets → fine-tuned transformers",
  },
  {
    title: "Backend",
    items: [
      "Flask",
      "FastAPI",
      "SQLAlchemy",
      "REST APIs",
      "JWT auth",
      "Redis",
      "Celery",
    ],
    note: "Stateless APIs, caching, background jobs",
  },
  {
    title: "Frontend",
    items: [
      "Next.js",
      "React",
      "Vue.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Bootstrap 5",
    ],
    note: "App Router, design systems, streaming UI",
  },
  {
    title: "Data",
    items: ["PostgreSQL (Neon)", "SQLite (WAL)", "Prisma"],
    note: "Schema-first, constraint-driven modeling",
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Vercel", "Vercel Blob", "Hugging Face Spaces"],
    note: "Ship on free tiers, keep it reproducible",
  },
];

export type ProjectLink = { github: string; live?: string };

/** Visible card storytelling — concise, verified, no metrics inflation. */
export type ProjectStory = {
  problem: string;
  solution: string;
  engineering: string;
  result: string;
};

export type ProjectDetail = {
  overview: string[];
  problem: string;
  architecture: string[];
  decisions: { title: string; body: string }[];
  challenges: string[];
  results: string[];
};

export type Project = {
  id: string;
  index: string;
  name: string;
  kind: string;
  tagline: string;
  story: ProjectStory;
  stack: string[];
  links: ProjectLink;
  image?: { src: string; alt: string };
  metrics?: { label: string; value: number; display: string }[];
  detail: ProjectDetail;
};

export const projects: Project[] = [
  {
    id: "cortex-agent",
    index: "01",
    name: "Cortex Agent",
    kind: "AI Agents · LLM Systems",
    tagline: "An autonomous multi-model AI agent studio, built on NVIDIA NIM frontier models.",
    story: {
      problem:
        "Hosted chat UIs cap context, hide tool use, and trap artifacts inside the conversation.",
      solution:
        "An autonomous agent studio — a ReAct loop running real tools, streamed into a Claude-style artifacts canvas.",
      engineering:
        "FastAPI gateway over NVIDIA NIM (1M-token context), 7 tools, SQLite WAL, SSE heartbeat multi-tab sync, PBKDF2 + HMAC auth, daily token quotas.",
      result:
        "Deployed at cortex-agent-tawny.vercel.app with automated test suites covering auth, tools and sync.",
    },
    stack: ["FastAPI", "LangChain", "NVIDIA NIM", "SQLite WAL", "SSE", "Vanilla JS"],
    links: {
      github: "https://github.com/23f2003236/cortex-agent",
      live: "https://cortex-agent-tawny.vercel.app",
    },
    image: {
      src: "/work/cortex-agent.webp",
      alt: "Cortex Agent landing page — autonomous multi-model AI agent studio",
    },
    metrics: [
      { label: "Max context window", value: 1_000_000, display: "1M" },
      { label: "Max output tokens", value: 128_000, display: "128K" },
      { label: "Autonomous tools", value: 7, display: "7" },
    ],
    detail: {
      overview: [
        "Cortex Agent bridges raw LLM APIs and an end-to-end autonomous research & coding environment. Users get multi-chapter, in-depth answers instead of shallow snippets, rendered as streaming Markdown with live artifact capture.",
        "It runs a dynamically selectable model registry on NVIDIA NIM — frontier models with up to 1,000,000-token context windows and 128,000-token output ceilings — fronted by a FastAPI gateway that owns auth, quotas, tool dispatch and SSE streaming.",
      ],
      problem:
        "Hosted chat UIs cap context, hide tool use, and lock artifacts inside the conversation. I wanted an agent workspace where long-context reasoning, real tools, and exportable artifacts are first-class — and where the whole stack could be self-hosted with zero vendor lock-in beyond the model API.",
      architecture: [
        "FastAPI gateway (Uvicorn ASGI) handling auth, quotas, tool execution and SSE streams",
        "LangChain ReAct agent engine with bound tool schemas; model-agnostic via OpenAI-compatible NIM endpoints",
        "Tool dispatcher: web_search (DuckDuckGo with exponential backoff), fetch_webpage (SSRF-guarded), calculator, wikipedia_lookup (EN/HI), weather_lookup (Open-Meteo), current_datetime, remember (persistent memory)",
        "SQLite in WAL mode as the transactional store — users, sessions, conversations, artifacts, usage quotas",
        "Sync engine: /api/sync/heartbeat + /api/sync/state keep every open tab consistent via SSE + polling",
        "Zero-bundler vanilla-JS frontend: Marked.js streaming render, Prism.js highlighting, KaTeX math/chemistry, DOMPurify sanitization",
        "Document ingestion pipeline: PyPDF, python-docx, OpenPyXL, Pillow",
      ],
      decisions: [
        {
          title: "NVIDIA NIM as the model layer",
          body: "Free-tier access to frontier-scale models with 1M context made long-document workflows possible without per-token cost anxiety; the OpenAI-compatible API keeps the registry swappable.",
        },
        {
          title: "ReAct over custom orchestration",
          body: "LangChain's ReAct loop gave auditable tool-calling with bound schemas. I wanted tool decisions visible and interruptible, not hidden inside a proprietary runtime.",
        },
        {
          title: "SQLite WAL instead of Postgres",
          body: "Write-Ahead Logging gives crash-resilient concurrent reads with mutex-guarded writes — zero infrastructure, zero setup, and it comfortably serves a single-node multi-user app.",
        },
        {
          title: "Zero-bundler frontend",
          body: "Pure ES6 + CSS variables with no build step keeps the project clone-and-run-able in seconds and makes the frontend auditable by anyone who can read vanilla JS.",
        },
        {
          title: "Security as a default",
          body: "PBKDF2-HMAC-SHA256 password hashing with per-user salts, HMAC-signed session tokens, daily token quotas, regex scrubbing of leaked keys in streams, and an SSRF guard blocking loopback/private ranges in the web-fetch tool.",
        },
      ],
      challenges: [
        "Streaming with reasoning headroom: reasoning models need dedicated +8K token headroom so internal thinking never starves user-facing output.",
        "Auto-healing syntax fences: when generation hits a token boundary mid-code-block, the live parser must close the fence before render to avoid a broken UI.",
        "Turn-order integrity across tabs: cryptographically guarded conversation sequencing prevents out-of-order message placement when the same conversation is open in multiple windows.",
      ],
      results: [
        "Deployed and publicly accessible at cortex-agent-tawny.vercel.app",
        "Shipped with automated test suites covering auth, quotas, models, tools (test_production_readiness.py) and multi-tab sync (test_multi_browser_sync.py)",
        "Under active development — architectural upgrades and new toolkits shipping continuously",
      ],
    },
  },
  {
    id: "nostalgianet",
    index: "02",
    name: "NostalgiaNet++",
    kind: "Product · Full-Stack",
    tagline: "A digital time capsule — seal memories now, unlock them years from now.",
    story: {
      problem:
        "Memory apps are photo dumps. A time capsule's whole point is a lock enforced by software — not hidden with CSS.",
      solution:
        "Seal photos, videos and letters inside TimeVaults with future unlock dates — group invites pre-seal, public discovery, unlock-day notifications.",
      engineering:
        "Next.js App Router + Prisma/PostgreSQL (Neon), NextAuth (bcrypt + OAuth), byte-signature upload validation, server-side sealed-content redaction on every route.",
      result:
        "Live at nostalgia-net-silk.vercel.app — runs entirely on free tiers, $0/month infrastructure.",
    },
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Vercel Blob"],
    links: {
      github: "https://github.com/23f2003236/NostalgiaNet",
      live: "https://nostalgia-net-silk.vercel.app",
    },
    image: {
      src: "/work/nostalgianet.webp",
      alt: "NostalgiaNet++ — a digital time capsule for the moments that matter",
    },
    detail: {
      overview: [
        "NostalgiaNet++ is a product, not a CRUD app: TimeVaults are sealed capsules of media and notes that stay locked until a chosen date. Contributors can be invited before the seal — perfect for group trips, birthdays and milestones.",
        "Beyond vaults there are Albums for collections that don't need a lock date, a Journal for day-to-day reflections, seven color themes with light/dark mode, shareable public links with auto-generated social preview cards, and an admin panel for moderation.",
      ],
      problem:
        "Most 'memory' apps are photo dumps. The emotional core of a time capsule is the lock — anticipation enforced by software. That raises hard requirements: content must be cryptographically out of reach until the unlock date, collaboration must end cleanly at the seal, and public discovery must never leak private media.",
      architecture: [
        "Next.js App Router + TypeScript: server components for authenticated shells, dedicated route groups for /discover (SEO-friendly), /v/[id] (public shareable vaults) and /join-vault/[token] (invite redemption)",
        "PostgreSQL (Neon) behind Prisma — schema covers users, vaults, memories, albums, journal entries, invites, reactions and moderation state",
        "NextAuth.js: credentials provider with bcrypt (12 salt rounds) + Google OAuth",
        "Vercel Blob for media storage with validated uploads (extension + byte-signature checks, size caps)",
        "Scheduled cron for unlock-day notifications; smoke-test script verifies the upload route after deploy",
      ],
      decisions: [
        {
          title: "Server-side redaction everywhere",
          body: "Sealed vault content (cover images, memories) is redacted at the data layer for any viewer who isn't the owner or invited contributor — enforced across every public and authenticated route. The lock is real, not cosmetic.",
        },
        {
          title: "Free-tier-only economics",
          body: "Neon Postgres, Vercel Blob, Vercel hosting — the whole product runs at $0/month. Constraints shaped the architecture: blob storage over local disk, serverless cron over a worker box.",
        },
        {
          title: "Upload trust nothing",
          body: "Files are validated by both extension and byte signature and size-capped before they ever touch storage. Admin credentials are generated from environment variables at setup time, never committed.",
        },
      ],
      challenges: [
        "Designing invite flows that expire cleanly when a vault seals, with tokens that can't be replayed afterwards.",
        "Keeping the discovery page SEO-friendly while guaranteeing zero leakage of sealed content into SSR HTML or social previews.",
        "Modeling time itself: unlock dates are business state — queries must distinguish 'not yet', 'unlocked', and 'sealed forever' without race conditions.",
      ],
      results: [
        "Live in production at nostalgia-net-silk.vercel.app — real users can seal vaults today",
        "Runs entirely on free tiers ($0/month infrastructure cost)",
        "Solo build, developed with AI coding tools for implementation and reviewed for architecture, security and correctness",
      ],
    },
  },
  {
    id: "smart-mcq-solver",
    index: "03",
    name: "Smart MCQ Solver",
    kind: "Deep Learning · IIT Madras",
    tagline: "A 4-model ensemble for 5-option multiple-choice QA — scored by MAP@3.",
    story: {
      problem:
        "5-option MCQ ranking scored by MAP@3 — while duplicated questions pushed naive local validation to a perfect ~1.0.",
      solution:
        "Four deliberately diverse models — TF-IDF+LogReg, a from-scratch BiLSTM, fine-tuned DeBERTa-v3-small and RoBERTa-base — fused by weighted rank voting.",
      engineering:
        "Leakage audit (242 duplicate train rows, 267 train/test overlaps), W&B-tracked training, clean src/ pipeline, Gradio demo on Hugging Face Spaces.",
      result:
        "Ensemble 0.7602 MAP@3 — above the best single model (0.7544).",
    },
    stack: ["PyTorch", "Transformers", "scikit-learn", "Weights & Biases", "Gradio"],
    links: {
      github: "https://github.com/23f2003236/DL-23f2003236-notebook-t22026",
      live: "https://huggingface.co/spaces/Rohan014/smart-mcq-solver-roberta",
    },
    metrics: [
      { label: "TF-IDF + LogReg", value: 0.7511, display: "0.7511" },
      { label: "BiLSTM (from scratch)", value: 0.754, display: "0.7540" },
      { label: "DeBERTa-v3-small", value: 0.7544, display: "0.7544" },
      { label: "RoBERTa-base", value: 0.7544, display: "0.7544" },
      { label: "Weighted ensemble", value: 0.7602, display: "0.7602" },
    ],
    detail: {
      overview: [
        "The task: given a question and five options (A–E), return the top-3 most likely correct answers, scored with MAP@3 (Mean Average Precision at 3). It's the Deep Learning course project at IIT Madras, framed as a Kaggle-style competition.",
        "The final ensemble — weighted rank voting across all four models (0.15 TF-IDF, 0.20 LSTM, 0.40 DeBERTa, 0.25 RoBERTa) — scored 0.7602 MAP@3 on the leaderboard, better than every individual model.",
      ],
      problem:
        "Multiple-choice QA is a ranking problem, not a generation problem. The trap is validation: duplicated and overlapping questions inflate local accuracy to ~1.0, so naive model selection would chase phantom gains. The leaderboard is the only honest signal.",
      architecture: [
        "TF-IDF + Logistic Regression — fast classical baseline over concatenated question+option text",
        "BiLSTM — word-level tokenizer, 2-layer bidirectional LSTM built and trained completely from scratch, no pretrained weights",
        "DeBERTa-v3-small — each (question, option) pair scored independently as correct/wrong through a custom classification head",
        "RoBERTa-base — Hugging Face's native multiple-choice head; all 5 options pass through the encoder in one shot",
        "Ensemble — per-model top-3 lists fused by weighted rank voting into the final prediction",
        "Clean src/ package: config, preprocessing, dataset, MAP@3 metric, ensemble, inference, predict — plus a standalone Gradio app on Hugging Face Spaces (ZeroGPU)",
      ],
      decisions: [
        {
          title: "Four deliberately different models",
          body: "A classical baseline, a from-scratch network, a pair-wise scorer and a joint-encoder cover different failure modes — diversity is what makes rank-vote ensembling work.",
        },
        {
          title: "Weights proportional to trust",
          body: "0.40 on DeBERTa and 0.25 on RoBERTa reflect leaderboard evidence, not intuition. The classical model still contributes 0.15 because its errors are the least correlated.",
        },
        {
          title: "Leaderboard over local validation",
          body: "After finding 242 duplicate train rows and 267 questions shared between train and test, every local metric became untrustworthy by construction. All model selection was anchored to MAP@3 on the leaderboard.",
        },
      ],
      challenges: [
        "The leakage audit: duplicate detection during EDA reframed the whole project — local validation scores near 1.0 were memorization, not learning.",
        "Budget-scale training: three deep models tracked end-to-end in Weights & Biases (loss, MAP@3, accuracy, F1 per epoch) to compare runs side by side on constrained compute.",
        "Packaging: turning notebooks into a clean src/ pipeline so the deployed Gradio demo loads the exact fine-tuned RoBERTa checkpoint used for scoring.",
      ],
      results: [
        "Ensemble MAP@3: 0.7602 — above the best single model (0.7544)",
        "RoBERTa-base deployed as a public Gradio demo on Hugging Face Spaces",
        "Full experiment trail: notebooks, milestones, W&B logs and a project report (PDF) in the repository",
      ],
    },
  },
  {
    id: "emp",
    index: "04",
    name: "Examination Management Portal",
    kind: "Backend Systems · Flask",
    tagline: "Institution-grade exam lifecycle with zero client-side JavaScript.",
    story: {
      problem:
        "Exam administration fails at the edges: double-booked seats, vague grading criteria, unaudited admin overrides.",
      solution:
        "A 3-role exam lifecycle platform — RBAC with approval gates, dynamic rubric grading, concurrency-safe slot booking.",
      engineering:
        "100% server-rendered PRG (zero client JS), atomic seat decrement with seat recovery, schema-level constraints, BookingHistory audit log, REST /api/v1.",
      result:
        "11/11 automated tests passing — auth, RBAC isolation, concurrency, cancellation, grading.",
    },
    stack: ["Flask 3.1", "SQLAlchemy 2.0", "SQLite", "Bootstrap 5", "Jinja2"],
    links: { github: "https://github.com/23f2003236/examination-management-portal" },
    detail: {
      overview: [
        "An institutional examination platform that governs the full lifecycle: courses, exams, rubrics, slots, bookings, evaluations and scorecards — across Administrators, Faculty Examiners and Student Candidates.",
        "The architectural constraint is the point: every critical workflow — authentication, scheduling, rubric building, booking, cancellation, grading, admin overrides — runs server-rendered over HTTP POST/GET with the PRG pattern. Zero client-side JavaScript required for core functionality.",
      ],
      problem:
        "Exam administration fails at the edges: two students booking the last seat simultaneously, examiners grading with vague criteria, admins overriding schedules without an audit trail. I wanted a system where those edges are handled by constraints and state machines, not by frontend polish.",
      architecture: [
        "Flask application factory with modular blueprints: main, auth, admin, examiner, student, api",
        "Declarative SQLAlchemy 2.0 models — User/ExaminerProfile/StudentProfile, Course, Examination, ExaminationSlot, Booking + BookingHistory (audit log), Evaluation + EvaluationRubricScore",
        "Programmatic database generation (init_db.py): tables, check constraints, foreign keys and seed data built entirely in code",
        "RBAC via Flask-Login + custom decorators (@role_required) with an approval-workflow gate for examiners (pending_approval state)",
        "Validators for slot overlap, student clash and single-booking; atomic seat decrement with 'Full' state transition and seat recovery on cancellation",
        "RESTful JSON API under /api/v1: health, statistics, courses, examinations, slots, examiners, students, bookings",
      ],
      decisions: [
        {
          title: "Zero-JS as a feature",
          body: "Server-rendered PRG removes an entire class of client bugs and makes the flows testable with plain HTTP. Bootstrap JS is bundled locally only for alerts/dropdowns — never for business logic.",
        },
        {
          title: "Schema as law",
          body: "Check constraints and foreign keys encode business invariants (capacity, status transitions) at the database level, so even a bug in a route can't corrupt the state machine.",
        },
        {
          title: "Audit everything an admin touches",
          body: "BookingHistory records reschedules and seat transfers — institutional systems need forensics, not just current state.",
        },
      ],
      challenges: [
        "Concurrency-safe booking: the test suite explicitly covers atomic seat decrement, transition to 'Full', overbooking rejection and the single-booking guarantee.",
        "Dynamic rubrics: multi-criterion evaluation built at runtime by admins, scored by examiners, converted to percentages and letter grades on printable scorecards (@media print styling).",
        "Role boundaries: HTTP 403 enforcement is tested — a student can't reach examiner routes even with a crafted request.",
      ],
      results: [
        "11/11 automated tests passing, covering auth, RBAC isolation, exam lifecycle, concurrency, cancellation, rescheduling and rubric grading",
        "Documented architecture: PROJECT_SPEC.md (business invariants), ARCHITECTURE.md (state machines, zero-JS design), DATABASE.md (ERD + data dictionary)",
      ],
    },
  },
];

/**
 * Compact secondary list — rendered as table rows, visually subordinate
 * to the four featured case studies. Order reflects priority.
 */
export const additionalProjects = [
  {
    name: "ParkIt",
    note: "Multi-user parking management — admin lots with auto-generated spots, first-available booking and release, occupancy history, Chart.js dashboards.",
    href: "https://github.com/23f2003236/parkit-system",
    tag: "Flask · Chart.js",
  },
  {
    name: "Hospital Management System",
    note: "Stateless JWT API with three roles (admin / doctor / patient), Redis-cached dashboards, Celery beat reminders and monthly reports.",
    href: "https://github.com/23f2003236/Hospital-Management-System",
    tag: "Flask · Vue · Redis · Celery",
  },
  {
    name: "TrekVault",
    note: "Trekking platform — 3-role RBAC, CSRF protection, trek lifecycle transitions, admin reports and global search.",
    href: "https://github.com/23f2003236/trekmanager",
    tag: "Flask · SQLAlchemy",
  },
  {
    name: "Python-DSA",
    note: "Structured data-structures & algorithms coverage in Python — foundations, searching and sorting, reference cheatsheets.",
    href: "https://github.com/23f2003236/Python-DSA",
    tag: "Python · DSA",
  },
  {
    name: "Deep Learning Crash Course",
    note: "Interactive, self-contained web resource covering core deep-learning concepts — the pattern first, then the PyTorch implementation.",
    href: "https://github.com/23f2003236/Deep-Learning",
    tag: "PyTorch · Teaching",
  },
] as const;

export const githubRepos = [
  { name: "cortex-agent", desc: "Autonomous multi-model AI agent studio — FastAPI, LangChain, NVIDIA NIM", href: "https://github.com/23f2003236/cortex-agent" },
  { name: "NostalgiaNet", desc: "Digital time capsule & memory vault — Next.js, TypeScript, Prisma", href: "https://github.com/23f2003236/NostalgiaNet" },
  { name: "DL-23f2003236-notebook-t22026", desc: "Smart MCQ Solver — 4-model ensemble, MAP@3 0.7602", href: "https://github.com/23f2003236/DL-23f2003236-notebook-t22026" },
  { name: "examination-management-portal", desc: "Zero-JS exam lifecycle platform — Flask, SQLAlchemy, 11/11 tests", href: "https://github.com/23f2003236/examination-management-portal" },
  { name: "Hospital-Management-System", desc: "JWT API + Redis cache + Celery jobs — Flask, Vue.js", href: "https://github.com/23f2003236/Hospital-Management-System" },
  { name: "parkit-system", desc: "Parking management with admin analytics — Flask, Chart.js", href: "https://github.com/23f2003236/parkit-system" },
  { name: "trekmanager", desc: "TrekVault trekking platform — Flask, MVC + service layer", href: "https://github.com/23f2003236/trekmanager" },
  { name: "Deep-Learning", desc: "Interactive Deep Learning crash course with PyTorch", href: "https://github.com/23f2003236/Deep-Learning" },
] as const;

export const stats = [
  { label: "Public repositories", value: 14, display: "14" },
  { label: "Live deployments", value: 3, display: "3" },
  { label: "Models ensembled", value: 4, display: "4" },
] as const;
