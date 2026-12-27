const email = "rohanobroy17@gmail.com";

export const site = {
  name: "Rohan Kumar",
  role: "AI/ML Engineer · Agentic AI Developer",
  email,
  links: {
    github: "https://github.com/23f2003236",
    linkedin: "https://www.linkedin.com/in/rohan-k-066b36410/",
    kaggle: "https://www.kaggle.com/lukerohan",
    email: `mailto:${email}`,
  },
  education: {
    school: "Indian Institute of Technology Madras",
    degree: "B.S. Data Science & Applications",
    status: "3rd-year student",
  },
  resumePath: "/rohan-kumar-resume.pdf",
} as const;

export const nav = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Model lab" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export type ProjectLink = { github: string; live?: string };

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
  stack: string[];
  links: ProjectLink;
  metrics?: { label: string; value: number; display: string }[];
  detail: ProjectDetail;
};

const nostalgia: Project = {
  id: "nostalgianet",
  index: "04",
  name: "NostalgiaNet++",
  kind: "Digital time capsule",
  tagline: "Seal photos, videos and letters with friends, then open them together on a date you choose.",
  stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Vercel Blob"],
  links: {
    github: site.links.github + "/NostalgiaNet",
    live: "https://nostalgia-net-silk.vercel.app",
  },
  detail: {
    overview: ["NostalgiaNet++ lets a group collect memories in a shared time capsule. Contributors can add photos and letters until the owner seals it. On the unlock date, the app sends a reminder."],
    problem: "A surprise only works if a public link or preview cannot reveal the contents of a sealed capsule too early.",
    architecture: [
      "Next.js handles shared vaults, invitations and public discovery pages.",
      "Prisma and PostgreSQL store membership, unlock dates and reactions. Vercel Blob stores media.",
      "Access checks run on the server before returning a vault or generating a preview.",
    ],
    decisions: [
      { title: "Separate permission from presentation", body: "The server removes restricted fields before the page gets its data, even on public links." },
      { title: "Check the upload itself", body: "File signatures and size limits help catch invalid media before storage." },
    ],
    challenges: ["Handling invitations on the boundary between contributions closing and the capsule unlocking."],
    results: ["Deployed a working app with group vaults, albums, journals and unlock-day notifications."],
  },
};

export const solver: Project = {
  id: "smart-mcq-solver",
  index: "03",
  name: "Smart MCQ Solver",
  kind: "Deep learning",
  tagline: "Four models rank the best three answers to each question. Their combined score reached 0.7602 MAP@3.",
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
};

export const moreProjects = [
  {
    name: "Orbit",
    note: "An AI/ML study book with coding labs, quizzes and a browser scratchpad.",
    href: "https://23f2003236.github.io/Orbit-AI-ML-Engineering/",
  },
  {
    name: "HMS",
    note: "Hospital Management System with role-based dashboards, appointment reminders and monthly reports.",
    href: site.links.github + "/Hospital-Management-System",
  },
  {
    name: "ParkIt",
    note: "Parking reservations with automatic spot assignment, booking history and occupancy charts.",
    href: site.links.github + "/parkit-system",
  },
] as const;

const scout: Project = {
  id: "scout",
  index: "01",
  name: "Scout AI",
  kind: "Research agent",
  tagline: "A research agent that plans a search, checks citations and shows how it reached each conclusion.",
  stack: ["LangGraph", "FastAPI", "NVIDIA NIM", "Vue", "PostgreSQL"],
  links: { github: site.links.github + "/Scout-AI" },
  detail: {
    overview: [
      "Give Scout a research question and watch it break the task into steps. You can inspect each tool call, pause to approve an action and export the report with its sources.",
    ],
    problem: "When a research agent cites a page, does the page actually support the claim? I wanted to see the evidence and give the agent a way to fill gaps.",
    architecture: [
      "A LangGraph planner turns the question into two to five steps. The executor selects tools and records each attempt.",
      "A verifier checks the citations. Missing evidence can send the task back to the executor before the final report.",
      "FastAPI streams updates to Vue as the run progresses. Checkpoints let a run pause for approval and resume later.",
    ],
    decisions: [
      { title: "Route by task", body: "I use Nemotron Super for planning and verification, and Lightning for shorter tool calls." },
      { title: "Limit retries", body: "Each step has a tool budget. Failed searches can try a different source within that limit." },
    ],
    challenges: ["Keeping human approval and recovery paths visible while the agent is running."],
    results: ["Inspectable execution traces, automated evaluation runs and exports in Markdown, CSV and PDF."],
  },
};

const cortex: Project = {
  id: "cortex",
  index: "02",
  name: "Cortex 5+",
  kind: "Multimodal AI",
  tagline: "An AI workspace for researching the web, asking questions about files and previewing generated code.",
  stack: ["NVIDIA NIM", "RAG", "TypeScript", "Prisma"],
  links: {
    github: site.links.github + "/CortexAI",
    live: "https://cortex-ai-eight-teal.vercel.app",
  },
  detail: {
    overview: ["Cortex brings document retrieval, web search, voice and vision into a single workspace. A split view lets you edit the output alongside the conversation."],
    problem: "A follow-up question about a project can depend on several files, a web source and an earlier version of a generated component. I wanted to keep that context together.",
    architecture: [
      "A model router selects from five models on NVIDIA NIM. Users can adjust the reasoning effort for a conversation.",
      "Retrieval pulls relevant passages from project files. Web research can run additional searches and link claims to sources.",
      "A sandbox renders generated React and HTML, with a version history for reviewing changes.",
    ],
    decisions: [
      { title: "Separate the preview", body: "A dedicated preview pane isolates generated output while the conversation stays visible." },
      { title: "Keep local setup small", body: "Prisma supports a local SQLite setup and PostgreSQL for the hosted app." },
    ],
    challenges: ["Preserving file and chat boundaries between users while supporting public links for selected outputs."],
    results: ["A deployed workspace with cited research, selectable models and versioned previews."],
  },
};

export const featured = [scout, cortex, solver, nostalgia];
