# Worklog

---
Task ID: 1-3b
Agent: main (Super Z)
Task: Portfolio website for Rohan Kumar — environment init + verified research + screenshot assets

Work Log:
- Initialized fullstack Next.js 16 env via init script
- GitHub research (API rate-limited → HTML/raw scraping):
  - Repos found: cortex-agent, TDS-FOLDER, Python-DSA, examination-management-portal, NostalgiaNet, Deep-Learning, System-commands-oppe-notes, DL-23f2003236-notebook-t22026, Hospital-Management-System, trekmanager, Fast-API-file-Validation-Service, git-security-fix, parkit-system, Parking_App
  - Read READMEs: cortex-agent, NostalgiaNet, examination-management-portal, parkit-system, HMS, trekmanager, DL-notebook + DL-notebook/deployment
- VERIFIED live URLs (all HTTP 200):
  - Cortex Agent: https://cortex-agent-tawny.vercel.app (from repo About sidebar)
  - NostalgiaNet: https://nostalgia-net-silk.vercel.app (from README)
  - Smart MCQ Solver HF Space: https://huggingface.co/spaces/Rohan014/smart-mcq-solver-roberta (space sleeping; direct embed unreachable → NO screenshot, no fabricated metrics usage beyond README-verified numbers)
- Captured real screenshots: public/work/nostalgianet.webp (49KB), public/work/cortex-agent.webp (41KB), 1440x900
- Reference site aloktripathi1.github.io studied (multi-page IA: Home/Work/Blog/Projects/Resume; project cards with Live links). Design NOT copied — dark editorial-tech per user spec.

Stage Summary — VERIFIED PROJECT FACTS (do not fabricate beyond these):
1. Cortex Agent — autonomous multi-model AI agent studio. FastAPI 0.116+, LangChain v0.3+, NVIDIA NIM (models up to 1M ctx / 128K out), ReAct loop (web_search DuckDuckGo, SSRF-guarded fetch_webpage, calculator, wikipedia EN/HI, weather Open-Meteo, datetime, persistent memory), Claude-style artifacts/canvas split view, KaTeX, multi-browser/multi-tab sync via SSE+heartbeat, SQLite WAL, PBKDF2-HMAC-SHA256 + HMAC-SHA256 sessions, daily token quotas, zero-bundler vanilla JS FE, PyPDF/docx/OpenPyXL/Pillow ingestion, automated test suites. LIVE.
2. NostalgiaNet++ — digital time capsule & memory vault. Next.js App Router + TS, PostgreSQL/Neon, Prisma, NextAuth (bcrypt creds + Google OAuth), Vercel Blob, Tailwind + shadcn/ui, Framer Motion. TimeVaults w/ future unlock dates, group invites pre-seal, public discovery, unlock notifications (cron), albums, journal, 7 themes, social preview cards, admin panel. bcrypt 12 rounds, server-side sealed-content redaction, upload validation (extension+byte signature, size caps), $0/mo free tier. LIVE.
3. Smart MCQ Solver (IITM DL/GenAI, Kaggle-style "Smart MCQ Solver Challenge") — 5-option MCQ → top-3 prediction, MAP@3. VERIFIED scores: TF-IDF+LogReg 0.7511, BiLSTM-scratch 0.7540, DeBERTa-v3-small 0.7544, RoBERTa-base 0.7544, weighted rank-vote ensemble 0.7602 (weights .15/.20/.40/.25). Data-leakage audit (242 dup train rows, 267 train/test overlap). W&B tracking. Gradio+ZeroGPU on HF Spaces. Clean src/ package + project_report.pdf.
4. Examination Management Portal — Flask 3.1 + SQLAlchemy 2.0 + SQLite + Bootstrap 5.3 + Jinja2. Zero client-JS core (PRG, server-rendered), 3-role RBAC + examiner approval gate, dynamic rubric builder/grading, concurrency-safe slot booking (atomic seat decrement, anti-overbook, single-booking, seat recovery), BookingHistory audit, admin overrides, programmatic DB init, REST /api/v1, 11/11 tests. No live URL.
5. ParkIt — Flask + Flask-Login/WTF/SQLAlchemy + SQLite + Bootstrap 5 + Chart.js. Admin (lots, auto spot creation, occupied details, users, charts), user (book first-available, release, history, charts). No live URL.
6. Hospital Management System — Flask + Vue.js + SQLite + Redis + Celery. JWT stateless auth, 3 roles (admin/doctor/patient), blueprints, role guards, Redis caching, Celery beat: daily reminders + monthly reports.
7. TrekVault (trekmanager) — Flask + SQLAlchemy + WTForms + Bootstrap 5. MVC + service layer, 3 roles (admin/guide/trekker), CSRF, trek lifecycle transitions, approvals/blacklists, reports, global search.
8. Deep-Learning repo = "Deep Learning Crash Course with PyTorch" interactive HTML course.
9. Python-DSA — DSA coverage in Python (foundations, searching/sorting, cheatsheet).
10. Fast-API-file-Validation-Service — name only (empty README); minor mention.

Tech stack (verified only): Python, TypeScript, JavaScript, SQL / PyTorch, scikit-learn, HF Transformers, LangChain, NVIDIA NIM, W&B, Gradio / Flask, FastAPI, SQLAlchemy, Celery, Redis, JWT, REST / Next.js, React, Vue.js, Tailwind, shadcn/ui, Bootstrap 5, Framer Motion / PostgreSQL (Neon), SQLite (WAL), Prisma / Git, GitHub, Vercel, Vercel Blob, HF Spaces. NO Docker evidence → excluded.

Profile: Rohan Kumar, 3rd-yr B.S. Data Science & Applications @ IIT Madras. GitHub github.com/23f2003236 · LinkedIn /rohan-k-066b36410 · Kaggle /lukerohan · rohanobroy17@gmail.com. Bio keyword: "Stoicism".

---
Task ID: 4-10
Agent: main (Super Z)
Task: Build the portfolio website + resume PDF + end-to-end verification

Work Log:
- Generated ATS resume PDF (scripts/gen_resume.py, skill: pdf/briefs/resume.md, palette #318bb8) → 1 page, pdf_qa PASS, served at /rohan-kumar-resume.pdf + copy in download/
- Generated OG image (scripts/gen_og.py) → public/og.png (1200x630)
- Built site (Next.js 16, single / route):
  - src/lib/data.ts — all verified facts/links/metrics typed
  - src/app/layout.tsx — Space Grotesk + Inter + JetBrains Mono (next/font), full SEO (title/desc/OG/Twitter/canonical/JSON-LD Person)
  - src/app/globals.css — editorial-dark token system (#0a0b0e / #eceae4 / #8d96a8 / #67e8f9), reveal/pulse/meter/frame/nav-underline utilities, reduced-motion support
  - Components: nav (scroll progress, active section, mobile menu, lg breakpoint fix), command-palette (Ctrl+K, cmdk), hero (workspace terminal panel, CountUp verified stats), work (featured/split/metrics/wide/compact editorial cards + dialog case studies), about, stack, approach, opensource (GitHub repos + Kaggle), resume-section, contact+footer, reveal/CountUp primitives
- Agent Browser verification (desktop 1440 / tablet 768 / mobile 390):
  - Fixed: bg-blueprint mask swallowing hero lower content (moved to overlay layer)
  - Fixed: tablet nav cramp (desktop nav now lg+; logo/CtrlK nowrap)
  - Fixed: lint errors (setState-in-effect x2 in reveal.tsx)
  - Verified: hero render + fonts loaded (Space Grotesk/Inter/JetBrains Mono), all 8 sections, case-study dialogs (desktop+mobile), command palette via button AND synthetic Ctrl+K (cmdk-root=1), mobile menu open/close, resume.pdf HTTP 200, zero console/page errors, dev.log clean
- Fixed CORS dev warning via next.config allowedDevOrigins

Stage Summary:
- Deliverable: full portfolio at / (preview: https://preview-chat-ae4ff6c5-e96a-4c07-9fa8-9d27f17d1ab6.space-z.ai/)
- Assets: public/work/cortex-agent.webp, public/work/nostalgianet.webp (real screenshots), public/og.png, public/rohan-kumar-resume.pdf
- All project facts/links/metrics verified from GitHub; no fabricated claims. HF Space screenshot intentionally omitted (space sleeping).

---
Task ID: 5
Agent: main (Super Z)
Task: Final senior-level design & content polish pass (refinement, not redesign)

Work Log:
- Re-verified all 6 external URLs (5x200; LinkedIn 999 = known bot-block, URL canonical)
- Avatar (user request: photo top-left like reference site): generated public/avatar.png via scripts/gen_avatar.py (RK monogram, site palette, cyan arc); NOTE user's uploaded files did not persist on server (upload/ empty) -> designed placeholder; replacing public/avatar.png with a real square photo swaps it everywhere (next/image)
- Nav: avatar + name top-left (desktop + mobile); hero identity row (avatar + name + IITM · DS)
- Hero: new engineering positioning h1 = site.positioning ["AI / ML Engineering", "Full-Stack Systems"] (uppercase display, line2 muted, text-balance); supporting statement exact user wording; availability gated by site.availability=false (chip removed)
- data.ts: ProjectStory type {problem,solution,engineering,result}; story blocks for 4 featured; removed HMS+ParkIt Project entries + labProjects; new additionalProjects (ParkIt, HMS, TrekVault, Python-DSA, DLCC); softened "production-ready answers" -> "in-depth answers"; grep confirms zero production-grade/ready claims in src
- work.tsx: StoryBlock (P/S/E/R labeled grid, RESULT emphasized); FeaturedCard=01 dominant w/ metrics strip; SplitCard=02; MetricsCard=03 (leaderboard panel relabeled "Result — verified leaderboard · MAP@3", P/S/E left); WideCard=04 horizontal 4-across story (removed redundant highlights list); Additional projects compact rows w/ "smaller scope, same standards"
- approach.tsx: client component; stages renamed IDEA->SYSTEM DESIGN->IMPLEMENTATION->EVALUATION->DEPLOYMENT; scroll-linked rail fill (desktop horizontal vh*0.88-r.top)/(vh*0.5), mobile vertical (vh*0.62-r.top)/h; nodes/titles activate from progress; mono phase readout "phase 0x/05 — <stage>"; reduced-motion -> progress=1 (rAF-wrapped for lint); FIXED desktop mapping bug (r.left static during vertical scroll)
- resume: gen_resume.py rewritten (LH 11.2, tighter sections, factual summary "Two web applications live on Vercel and one ML demo on HF Spaces", 4 featured projects w/ Live+GitHub meta lines, ADDITIONAL PROJECTS compressed one-liners, Also: line) -> 1 page; copied to download/
- resume-section.tsx contents list updated; about.tsx softened ending; og.png regenerated w/ new positioning
- QA: lint 0 errors; build pass; browser tests 1440/768/390/430: no h-scroll anywhere, hero/buttons/stats/cards/dialogs/menu verified, rail animates per scroll (phase 04->05 observed), Ctrl+K palette, case-study dialog desktop+mobile, resume.pdf 200, 15 external links = verified set, keyboard Tab focus visible (2px outline), console clean (dev-only logs), SEO title/desc/OG/canonical/JSON-LD present

Stage Summary:
- Site refined in place, visual identity preserved (#0a0b0e/#eceae4/#8d96a8/#67e8f9)
- 4 featured projects dominate; 5 additional compact; P/S/E/R storytelling; zero fabricated claims
- avatar.png is a designed placeholder — swap file for real photo, no code change
