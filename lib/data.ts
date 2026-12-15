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
      "Built a Mixture-of-Experts language model that can grow new experts while it trains, then ran about 290 training runs on AMD hardware to test whether growing helps. It didn't reduce forgetting, but mixing old data into just 1% of each batch cut it by half.",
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
      "/assets/Neuro-genesis/growth-run.png",
      "/assets/Neuro-genesis/replay-budget.png",
      "/assets/Neuro-genesis/visualizer.png",
      "/assets/Neuro-genesis/title-card.jpg",
    ],
    imageAlts: [
      "One training run growing from 4 to 6 experts",
      "Forgetting falls by half with 1% replay",
      "Playback of the first AMD demo run",
      "Neuro-Genesis Engine title card",
    ],
    metric: "~290 training runs · 162/162 loss-raising shifts detected · 0 false alarms",
  },
  {
    id: "involeaf",
    title: "InvoLeaf",
    subtitle: "Efficient Vision Transformer for Plant Disease",
    description:
      "Built a lighter vision transformer that identifies tomato leaf diseases from photos. It matches ViT-B/16 at 99.9% accuracy on lab images with 25% fewer parameters. The study also tests blur, colour shift and real field photos, where the lighter model gives up some robustness.",
    tech: "PyTorch, Vision Transformers, Involution, ROCm",
    tags: ["Computer Vision", "Deep Learning", "Efficient AI"],
    github: "https://github.com/Jonathan-Jesni/InvoLeaf",
    links: [
      { label: "View Source", href: "https://github.com/Jonathan-Jesni/InvoLeaf" },
    ],
    images: [
      "/assets/InvoLeaf/cover.jpg",
      "/assets/InvoLeaf/robustness.png",
      "/assets/InvoLeaf/kernel-maps.jpg",
    ],
    imageAlts: [
      "InvoLeaf summary with three diseased tomato leaves",
      "Accuracy of InvoLeaf and ViT-B/16 on lab, altered and field photos",
      "How much each layer blends in the area around each spot on a leaf",
    ],
    metric: "99.9% lab accuracy · 25% fewer parameters · 23% fewer MACs",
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
    id: "t-24",
    title: "T-24",
    subtitle: "Vulnerability Triage with Code-Level Proof",
    description:
      "Checks whether a Python product can actually reach a newly reported vulnerability. An LLM only reads the advisory. A rule-based engine traces the code and decides, citing the exact file and line. It also drafts the 24-hour and 72-hour reports required by the EU Cyber Resilience Act.",
    tech: "Python, AST Call Graphs, OpenVEX, LLM Extraction, IBM Bob 2.0",
    tags: ["Security", "Static Analysis", "Guardrails"],
    github: "https://github.com/Jonathan-Jesni/T-24",
    links: [
      { label: "View Source", href: "https://github.com/Jonathan-Jesni/T-24" },
      { label: "Live Demo", href: "https://t-24.vercel.app/dossier/", demo: true },
    ],
    images: [
      "/assets/T-24/cover.png",
      "/assets/T-24/evidence-path.png",
      "/assets/T-24/after-fix.png",
    ],
    imageAlts: [
      "T-24 cover with the reporting deadline clock",
      "Evidence path showing how the product reaches a PyYAML vulnerability",
      "Rescan after the fix, with the PyYAML finding marked fixed",
    ],
    metric: "Verdicts cite file and line · 166 tests · drafts for human review",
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
      { label: "Live Demo (slow to start)", href: "https://ludexsite.onrender.com/", demo: true },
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
    status: "Exploring",
    title: "RAG & Agent Observability",
    description:
      "Learning how to trace what AI agents do at each step, and how to check that RAG answers come from the right sources. Exploring the tools and trying the ideas in small experiments.",
    tags: ["RAG", "AI Agents", "LLM Evaluation"],
    steps: ["READ", "TRY", "MEASURE", "COMPARE", "REFINE"],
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
