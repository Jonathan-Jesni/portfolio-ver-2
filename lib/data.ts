export const PROJECTS = [
  {
    id: "recoup",
    title: "Recoup",
    subtitle: "AI Payment Recovery Agent",
    description:
      "Diagnoses why Razorpay checkouts fail and picks one recovery action from a fixed menu. An LLM makes only that decision. Retry limits, cooldowns and stopping rules are enforced in code, and every step lands in an audit log.",
    proofPoints: [
      "Recovered 34 of 104 checkouts vs 19 for blind retries, in simulation",
      "Created real payment links through Razorpay's test-mode API",
      "Replays the full batch offline with no API keys",
    ],
    tech: "Python, Pydantic, SQLite, Razorpay API, Fireworks AI, Next.js",
    tags: ["Agentic AI", "FinTech", "Guardrails"],
    github: "https://github.com/Jonathan-Jesni/Recoup",
    links: [
      { label: "View Source", href: "https://github.com/Jonathan-Jesni/Recoup" },
      { label: "Live Dashboard", href: "https://recoup-agent.vercel.app/", demo: true },
    ],
    images: [
      "/assets/Recoup/dashboard.png",
      "/assets/Recoup/batch-replay.png",
      "/assets/Recoup/checkout-log.png",
      "/assets/Recoup/observed-payment.png",
    ],
    imageAlts: [
      "Recoup dashboard comparing the agent with a blind-retry baseline",
      "Batch replay of all 104 failed checkouts with cumulative simulated recovery",
      "Per-checkout log of failure type, actions taken and outcome",
      "Razorpay test-mode payment link moving from created to paid",
    ],
    metric: "34 vs 19 checkouts recovered (simulated) · 4.5 vs 9.2 links per recovery",
  },
  {
    id: "bandwidth",
    title: "BandWidth",
    subtitle: "Multi-Agent Code Review System",
    description:
      "Five AI agents review, fix, test and document GitHub pull requests across six containerized services. A Flask server verifies each GitHub webhook and hands the pull request to the agents, which push real fix commits and run pytest in a sandbox.",
    proofPoints: [
      "Orchestrated 5 agents across 6 containerized services",
      "Pushed fixes to 20 of 30 test PRs with planted bugs",
      "Escalates to a human when the agents get stuck",
    ],
    tech: "Python, Flask, Docker, Google Cloud, GitHub API, GPT-4o, DeepSeek-V4-Pro, Band AI, CI/CD, Agentic AI",
    tags: ["Agentic AI", "Multi-Agent", "CI/CD"],
    github: "https://github.com/Jonathan-Jesni/BandWidth",
    links: [
      { label: "View Source", href: "https://github.com/Jonathan-Jesni/BandWidth" },
      { label: "Live Demo", href: "https://band-width.vercel.app/", demo: true },
    ],
    images: [
      "/assets/Bandwidth/cover.svg",
      "/assets/Bandwidth/Architecture diagram.png",
      "/assets/Bandwidth/Band room mid-run -1.png",
      "/assets/Bandwidth/Band room mid-run.png",
      "/assets/Bandwidth/GitHub PR thread.png",
      "/assets/Bandwidth/GitHub PR thread -1.png",
    ],
    imageAlts: [
      "BandWidth cover",
      "BandWidth multi-agent pipeline architecture diagram",
      "Band collaboration room: agents reviewing a pull request",
      "Band collaboration room: BandWidth Engineer pushing an autonomous fix commit",
      "Autonomously generated pull request documentation on GitHub",
      "GitHub PR thread: a BandWidth agent answering a human reviewer's question",
    ],
    metric: "20 of 30 test PRs fixed · typically under 1 min to first fix",
  },
  {
    id: "neuro-genesis",
    title: "Neuro-Genesis Engine",
    subtitle: "Self-Growing Mixture-of-Experts Study",
    description:
      "Built a Mixture-of-Experts language model that can grow new experts while it trains, then ran about 290 training runs on AMD hardware to test whether growing helps. It didn't reduce forgetting, but replaying just 1% of old data cut it by half.",
    proofPoints: [
      "Detected 162 of 162 loss-raising data shifts with no false alarms",
      "Tested models from 22M to 124M parameters, including GPT-2",
      "Hot-swapped LLM-written PyTorch modules into live training",
    ],
    tech: "PyTorch, ROCm, Gemma-2-2b-it, Mixture-of-Experts, AST Validation",
    tags: ["Agentic AI", "Mixture-of-Experts", "AMD/ROCm"],
    github: "https://github.com/Jonathan-Jesni/neuro-genesis-engine",
    links: [
      { label: "View Source", href: "https://github.com/Jonathan-Jesni/neuro-genesis-engine" },
      { label: "Run Visualizer", href: "https://neuro-genesis-engine.vercel.app/", demo: true },
    ],
    images: [
      "/assets/Neuro-genesis/title-card.jpg",
    ],
    imageAlts: [
      "Neuro-Genesis Engine title card - self-expanding Mixture-of-Experts, AMD Developer Hackathon Act II",
    ],
    metric: "~290 training runs · 162/162 loss-raising shifts detected · 0 false alarms",
  },
  {
    id: "synthrescue",
    title: "SynthRescue",
    subtitle: "Autonomous AI Triage & Synthetic Data Engine",
    description:
      "Finds disaster survivors in drone images. A Blender pipeline renders and labels 3,000 synthetic scenes, combined with 3,115 public images to train a YOLOv8 detector. A web dashboard uses Gemini to turn detections into triage reports.",
    tech: "PyTorch, YOLOv8, Blender Python API, Next.js, FastAPI, Google Cloud",
    tags: ["Computer Vision", "Synthetic Data", "Deep Learning"],
    github:
      "https://github.com/Jonathan-Jesni/SynthRescue",
    links: [
      { label: "View Source", href: "https://github.com/Jonathan-Jesni/SynthRescue" },
      { label: "Backend", href: "https://github.com/Jonathan-Jesni/SynthRescue-Engine" },
      { label: "Live Demo", href: "https://synthrescue.vercel.app/", demo: true },
    ],
    images: [
      "/assets/Synthrescue/Live Tactical Command Dashboard.png",
      "/assets/Synthrescue/Live Tactical Command Dashboard 2.png",
      "/assets/Synthrescue/val_batch0_pred.jpg",
      "/assets/Synthrescue/val_batch1_pred.jpg",
      "/assets/Synthrescue/results.png",
      "/assets/Synthrescue/BoxPR_curve.png",
      "/assets/Synthrescue/confusion_matrix_normalized.png",
      "/assets/Synthrescue/System Diagram.png",
    ],
    imageAlts: [
      "Live tactical command dashboard",
      "Tactical command dashboard, detail view",
      "YOLOv8 detection predictions on a validation batch",
      "YOLOv8 detection predictions on a second validation batch",
      "Training results and metrics summary",
      "Precision-recall curve",
      "Normalized confusion matrix",
      "SynthRescue system architecture diagram",
    ],
    metric: "96.7% precision · ~74% recall · 6,115-image dataset",
  },
  {
    id: "ludex",
    title: "Ludex",
    subtitle: "Hybrid Game Recommendation System",
    description:
      "Recommends Steam games by combining content-based and collaborative filtering, then re-ranks the results for variety. Players sign in with Steam to get suggestions based on their own library.",
    tech: "Python, Scikit-learn, Implicit ALS, Steam API",
    tags: ["Machine Learning", "Recommendation Systems", "Python"],
    github: "https://github.com/Jonathan-Jesni/LudexSite",
    links: [
      { label: "View Source", href: "https://github.com/Jonathan-Jesni/LudexSite" },
      { label: "Backend", href: "https://github.com/Jonathan-Jesni/Ludex" },
      { label: "Live Demo", href: "https://ludexsite.onrender.com/", demo: true },
    ],
    images: [
      "/assets/Ludex/ludex-dashboard.png",
      "/assets/Ludex/ludex-reccomendations.png",
      "/assets/Ludex/ludex-login.png",
      "/assets/Ludex/Hybrid Scoring Fusion Process.png",
      "/assets/Ludex/steam_played_vs_unplayed.png",
      "/assets/Ludex/System Diagram.jpg",
    ],
    imageAlts: [
      "Ludex dashboard",
      "Ludex personalized game recommendations",
      "Ludex login interface",
      "Hybrid scoring fusion process",
      "Steam played vs unplayed analysis",
      "Ludex system architecture diagram",
    ],
    metric: "Hybrid filtering · diversity re-ranking · Steam sign-in",
  },
] as const;

export const FEATURED_PROJECTS = PROJECTS.slice(0, 3);
export const SECONDARY_PROJECTS = PROJECTS.slice(3);


export const BUILDING = [
  {
    id: "building-observability",
    status: "Active",
    title: "Agent Observability & RAG Tooling",
    description:
      "Instrumenting BandWidth's multi-agent runs - trace capture, handoff timelines, and RAG pipeline tooling.",
    tags: ["Agentic AI", "RAG", "LLMOps"],
    steps: ["RESEARCH", "PROTOTYPE", "EVALUATE", "REFINE", "DEPLOY"],
  },
  {
    id: "building-roboflow",
    status: "Contributing",
    title: "Open Source — Roboflow RF-DETR",
    description:
      "Three pull requests merged into RF-DETR, Roboflow's real-time detection library, bringing its config, transforms and save_grids modules under strict type checking. Still actively contributing to open source.",
    tags: ["Python", "Type Safety", "Open Source"],
    steps: ["ISSUE", "PATCH", "REVIEW", "MERGE", "RELEASE"],
  },
] as const;

export type BuildingItem = (typeof BUILDING)[number];
