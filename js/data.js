/* ------------------------------------------------------------------
   EDIT ME — everything shown on the inner pages comes from here.
   ------------------------------------------------------------------ */
window.SITE = {
  name: "Mayank Attri",
  role: "Full-Stack AI Engineer",
  tagline: "5 years building secure, end-to-end products, AI tools and integrations in TypeScript, Node.js and Python.",
  email: "attrimayank16@gmail.com",
  phone: "+91 87505 96624",
  links: [
    { label: "GitHub", href: "https://github.com/mayank776", handle: "mayank776" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mayank-attri-99757a137", handle: "mayank-attri" },
    { label: "X / Twitter", href: "https://x.com/AI_with_Attri", handle: "@AI_with_Attri" },
    { label: "Codeforces", href: "https://codeforces.com/profile/Mr_rust_776", handle: "Mr_rust_776" },
  ],

  // Competitive programming: the Lab shows a live card read from Codeforces' public API.
  codeforces: { handle: "Mr_rust_776", language: "Rust" },

  projects: [
    {
      name: "DevLabs",
      year: "2026",
      status: "Live",
      blurb:
        "A small software studio in Haldwani that builds websites, online stores and booking systems for local businesses. Sites go live in 2–4 weeks, are run from a phone, have no monthly fees, and load fast even on slow mobile internet.",
      tags: ["Astro", "TypeScript", "Performance", "Accessibility"],
      links: [{ label: "Live", href: "https://devlabs-studio.vercel.app" }],
    },
    {
      name: "Maa Varahi Darshan",
      year: "2026",
      status: "Live",
      blurb:
        "A website for a taxi and pilgrimage travel company in Kathgodam, Uttarakhand. Visitors browse 36 destinations, from Kumaon temples to the Char Dham Yatra, view the cars and reviews, and get a fare on WhatsApp in a few taps. Hindi and English throughout.",
      tags: ["Astro", "TypeScript", "WhatsApp booking", "SEO"],
      links: [{ label: "Live", href: "https://maa-varahi-darshan.vercel.app" }],
    },
    {
      name: "Shubh Patrika",
      year: "2026",
      status: "Live",
      blurb:
        "Invitations that guests love to open. Every wedding, birthday or griha pravesh gets its own webpage: pick a template, fill in names, dates and venues, and share one link. Guests RSVP, get directions and see the gift list. ₹100 per invite, no subscription.",
      tags: ["JavaScript", "Express", "HTML / CSS", "QR codes"],
      links: [{ label: "Live", href: "https://shubh-patrika-delta.vercel.app" }],
    },
    {
      name: "The Road to Doomsday",
      year: "2026",
      status: "Live",
      blurb:
        "A visual, evidence-labelled guide to the MCU threads leading into Avengers: Doomsday: a ten-stop timeline, a Doctor Doom dossier, a 3D connections map you can orbit, and flip-card clues, each tagged confirmed, supported or fan theory.",
      tags: ["Next.js", "TypeScript", "Three.js / R3F", "GSAP", "Tailwind"],
      links: [
        { label: "Live", href: "https://road-to-doomsday-nu.vercel.app" },
        { label: "Code", href: "https://github.com/mayank776/road-to-doomsday" },
      ],
    },
    {
      name: "Ambient Email Agent",
      year: "2026",
      status: "AI project",
      blurb:
        "An always-on agent that reads, sorts and drafts replies for 100+ emails a day, escalating only what needs a human. Cut manual email effort by about 80%.",
      tags: ["LangGraph", "Gmail API", "Python", "Agents"],
      links: [],
    },
    {
      name: "DocChat",
      year: "2026",
      status: "AI project",
      blurb:
        "Multi-agent RAG over your documents: hybrid keyword and vector search, with self-correcting agents that check their own answers against the sources to cut hallucinations.",
      tags: ["Google ADK", "ChromaDB", "RAG", "Multi-agent"],
      links: [],
    },
  ],

  experience: [
    {
      role: "AI Product Developer",
      org: "Softlab Solutions",
      period: "Dec 2025 — now",
      note: "AI products at a HubSpot Elite partner.",
      points: [
        "Lead the AI-first initiative; built HubAudit AI, an LLM-powered HubSpot audit tool with Azure OpenAI insights.",
        "Built ERP sync (Infor, INxSQL) and Salesforce migrations into HubSpot.",
        "Built MCP servers that let AI agents use enterprise APIs as tools.",
        "Built agentic workflows that combine LLM reasoning with live CRM data.",
        "Shipped a multi-property event booking platform on HubSpot serverless.",
      ],
    },
    {
      role: "Freelance Web Developer · Co-founder",
      org: "DevLabs",
      period: "Feb 2025 — now",
      points: [
        "Co-founded a studio shipping business websites and AI-powered solutions for small businesses.",
        "Launched Shubh Patrika, a paid invitation product with RSVP and QR codes.",
        "Built a bilingual travel site with WhatsApp booking across 36 destinations.",
      ],
    },
    {
      role: "Full-Stack Developer",
      org: "Eupheus Learning",
      period: "May 2022 — Feb 2025",
      points: [
        "Integrated 4 payment gateways (RazorPay, Paytm, BillDesk, SmartPay) processing ₹5 Cr+ a month (~$550K) at a 99.98% success rate.",
        "Built a Redis pipeline generating 30,000+ receipts a day, lifting fee collection by 20%.",
        "Ran 100+ REST APIs for 1,000+ schools; cut report-generation lag by 63%.",
        "Owned 3 product modules end to end, from database schema to Node.js backend to Angular UI.",
        "Led an intern team on the integrations behind a 50% pricing-tier increase.",
      ],
    },
    {
      role: "Graduate Trainee",
      org: "Nektar.ai",
      period: "Jan 2022 — May 2022",
      points: [
        "Built React/TypeScript UI components with Styled-Components and framer-motion; integrated Sentry.io for real-time frontend and backend error monitoring.",
      ],
    },
    {
      role: "Software Engineer Intern",
      org: "FunctionUp",
      period: "Aug 2021 — Jan 2022",
      points: [
        "Built RESTful APIs in Node.js with MongoDB/Mongoose: JWT auth, RBAC, middleware pipelines and aggregation-based query optimisations.",
      ],
    },
  ],

  // The Lab: big ideas, explained for beginners.
  // To add an idea, copy one block below: id (used in the URL), title, hook,
  // color, source, steps (3-6 short cards) and vision. Optional: try (a command to copy).
  lab: [
    {
      id: "neural-nets",
      title: "Neural networks",
      hook: "How a guess, a mistake and a nudge became ChatGPT.",
      color: "#ad4a3b",
      source: { title: "Neural Networks: Zero to Hero", by: "Andrej Karpathy", href: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", cta: "Watch the series" },
      steps: [
        { name: "A neuron, by hand", tags: ["micrograd", "backpropagation"],
          blurb: "A neural network is just a big math function with knobs. Backpropagation tells every knob which way to turn to make fewer mistakes. Build it in about 100 lines of Python and the magic becomes mechanics." },
        { name: "Teaching it to write", tags: ["makemore", "next-letter prediction"],
          blurb: "Show it 32,000 names and let it guess the next letter, again and again. Soon it invents names that never existed. That one trick, predicting what comes next, is the seed of every language model." },
        { name: "Going deeper, staying stable", tags: ["MLP", "BatchNorm", "gradients"],
          blurb: "Stack more layers and things break: signals fade away or blow up. Learn to read a network's vital signs and keep training healthy, the quiet skill that makes deep learning work." },
        { name: "Looking further back", tags: ["WaveNet", "context"],
          blurb: "Better guesses need a longer memory. Arrange the layers like a tree so the model can take in a bigger stretch of text at once." },
        { name: "Building GPT", tags: ["attention", "tokenizer", "GPT-2"],
          blurb: "Attention lets every word look at every other word and decide what matters. Build a GPT from scratch, write its tokenizer, then reproduce GPT-2: the same blueprint behind ChatGPT." },
      ],
      vision: "None of this is magic. The systems changing how we write, code and learn are made of small parts you can build in an afternoon: a guess, a mistake, a nudge, repeated billions of times. Understanding them from scratch is how you stop just using AI and start shaping it.",
    },
    {
      id: "rea",
      title: "Reverse engineering",
      hook: "Ask your AI agent how any app really works.",
      color: "#3d6184",
      source: { title: "REA: Reverse Engineer Anything", by: "rea.tools", href: "https://rea.tools/", cta: "Visit rea.tools" },
      try: "npx rea-agents@latest setup",
      steps: [
        { name: "Every app is a closed box", tags: ["curiosity"],
          blurb: "Every app, game and website runs on instructions you never see. Reverse engineering is the art of opening the box and reading them." },
        { name: "Ask one question", tags: ["coding agents", "Claude Code"],
          blurb: "Pick a single feature, like how fast the Chrome dinosaur game speeds up, and ask your coding agent about it." },
        { name: "Let the agent look inside", tags: ["code", "runtime"],
          blurb: "REA gives the agent tools to read the program's code and watch what it actually does while it runs, instead of guessing." },
        { name: "Get a real answer", tags: ["dino game", "calculator"],
          blurb: "The dino starts at speed 6 and climbs toward 13. Windows Calculator's % key follows two different rules, depending on whether it comes after + or ×. Real rules, found in the real program." },
        { name: "Rebuild it, change it", tags: ["experiments", "RL environments"],
          blurb: "Explain the feature, then try a change. REA can even turn a recorded web app session into a local playground for training and testing AI agents." },
      ],
      vision: "Software stops being a black box. When anyone can ask why a program behaves the way it does and get a real answer, every app becomes a textbook, and learning to build becomes learning by taking things apart.",
    },
    {
      id: "quantum",
      title: "Quantum computing",
      hook: "Computers that work the way nature does.",
      color: "#75496e",
      source: { title: "Quantum computing for the very curious", by: "Andy Matuschak & Michael Nielsen", href: "https://quantum.country/qcvc", cta: "Read the essay" },
      steps: [
        { name: "Bits become qubits", tags: ["qubit", "superposition"],
          blurb: "An ordinary bit is 0 or 1. A qubit can be a blend of both at once, written as a small vector of numbers called its state." },
        { name: "Gates that reshape a qubit", tags: ["NOT gate", "Hadamard"],
          blurb: "Quantum programs are circuits of gates. The NOT gate flips a qubit; the Hadamard gate turns a certain 0 into an even blend of 0 and 1." },
        { name: "Looking changes everything", tags: ["measurement", "probability"],
          blurb: "Measuring a qubit forces it to pick 0 or 1, with odds set by its state. The art is arranging gates so the answer you want becomes the likely one." },
        { name: "Qubits working together", tags: ["CNOT", "universal computing"],
          blurb: "The controlled-NOT gate links two qubits so one steers the other. With a small set of gates like these, you can build any quantum computation." },
        { name: "Learning that sticks", tags: ["spaced repetition", "mnemonic medium"],
          blurb: "The essay is an experiment too: questions woven into the reading come back over days and weeks, so the ideas stay with you for years instead of days." },
      ],
      vision: "The physicist David Deutsch asked whether one machine could simulate any physical system. Quantum computers are that question turning into hardware. Learning their math today is like learning to program when computers still filled whole rooms.",
    },
  ],
  education: { degree: "B.Tech — Metallurgical & Materials Engineering", school: "NIT Rourkela", period: "2017 — 2021" },

  certifications: [
    "Agentic AI (LangChain, LangGraph) — IBM",
    "Advanced RAG — IBM",
    "Multimodal GenAI Apps — IBM",
  ],

  toolkit: [
    { group: "Languages", items: ["TypeScript", "Rust", "Python"] },
    { group: "AI & LLM", items: ["Google ADK", "MCP", "LangChain", "LangGraph", "RAG", "Neural nets / Transformers"] },
    { group: "Full-stack", items: ["React", "Next.js", "Node.js", "Express", "FastAPI", "Angular"] },
    { group: "Cloud & databases", items: ["AWS / GCP", "Docker", "Kubernetes", "SQL", "MongoDB", "Redis", "Vector DBs"] },
    { group: "Platforms", items: ["HubSpot", "Salesforce", "n8n", "Hugging Face"] },
    { group: "Security & integrations", items: ["OAuth 2.0", "JWT", "RBAC", "Webhooks", "OpenAPI"] },
    { group: "AI dev tools", items: ["Claude Code", "Cursor", "OpenClaw"] },
  ],
};
