// A field can use a plain string or a pair of Chinese and English values.
const academicAdvisor = {
  name: { zh: "贺瑞芳教授", en: "Prof. Ruifang He" },
  url: "https://cic.tju.edu.cn/faculty/heruifang/index.html",
};
const labUrl = "https://cic.tju.edu.cn/kxyj/kyjd.htm";

window.academicProfile = {
  showPending: true,
  hiddenSections: ["tech-report", "invited-talks", "academic-services"],
  name: { zh: "郭嘉梁", en: "Jialiang Guo" },
  role: { zh: "人工智能硕士研究生", en: "Master’s student in Artificial Intelligence" },
  affiliation: { zh: "天津大学", en: "Tianjin University" },
  photo: "./assets/profile.jpg",
  links: {
    email: "jlguo@tju.edu.cn",
    github: "https://github.com/ResDream",
    scholar: "https://scholar.google.com/citations?user=Eigk51AAAAAJ&hl=zh-CN",
    xiaohongshu: "",
    wechat: "",
    wechatId: "gjl15536369816",
    csdn: "https://blog.csdn.net/qq_51957239?type=blog",
  },
  bio: {
    zh: [
      "我目前在天津大学智能与计算学部攻读人工智能硕士学位，师从",
      { label: academicAdvisor.name.zh, url: academicAdvisor.url },
      "，在",
      { label: "天津市认知计算与应用重点实验室", url: labUrl },
      "开展研究。2024 年，我在哈尔滨工程大学获得计算机科学与技术学士学位。我已在人工智能领域的顶级会议和期刊发表 4 篇论文。",
    ],
    en: [
      "I am a master’s student in Artificial Intelligence at the College of Intelligence and Computing, Tianjin University, advised by ",
      { label: academicAdvisor.name.en, url: academicAdvisor.url },
      ". I conduct research at the ",
      { label: "Tianjin Key Laboratory of Cognitive Computing and Application", url: labUrl },
      ". I received my bachelor’s degree in Computer Science and Technology from Harbin Engineering University in 2024. I have published 4 papers in leading AI conference proceedings and journals.",
    ],
  },
  internshipBio: {
    zh: "我目前在小红书 AllSpark 点点团队实习，参与点点 AI 助手的后训练。此前，我在字节跳动剪映团队从事 Coding Agent 训练，并在美团 LongCat Interaction 团队参与客服基础模型训练。",
    en: "I am currently interning with Xiaohongshu’s AllSpark Diandian team, where I contribute to post-training for the Diandian AI assistant. Previously, I worked on training coding agents with ByteDance’s CapCut team and helped train a foundation model for customer service with Meituan’s LongCat Interaction team.",
  },
  interests: [
    { title: { zh: "智能体强化学习", en: "Agentic Reinforcement Learning" } },
    { title: { zh: "长程智能体训练", en: "Long Horizon Agent Training" } },
    { title: { zh: "大语言模型推理", en: "Large Language Model Reasoning" } },
  ],
  researchGoal: {},
  availability: {},
  news: [
    {
      dates: "2026.09",
      title: "ADKV",
      description: { zh: "获 NeurIPS 2026 录用。", en: "was accepted to NeurIPS 2026." },
      url: "https://neurips.cc/virtual/2026/poster/150885",
      emphasis: true,
    },
    {
      dates: "2026.04",
      title: "NexGRPO",
      description: { zh: "获 ACL 2026 主会录用。", en: "was accepted to the ACL 2026 main conference." },
      url: "https://aclanthology.org/2026.acl-long.1682/",
      emphasis: true,
    },
    {
      dates: "2026.04",
      title: "VANE",
      description: { zh: "获 Findings of ACL 2026 录用。", en: "was accepted to Findings of ACL 2026." },
      url: "https://aclanthology.org/2026.findings-acl.1434/",
      emphasis: true,
    },
  ],
  education: [
    {
      title: { zh: "人工智能硕士", en: "Master’s in Artificial Intelligence" },
      organization: { zh: "天津大学，智能与计算学部", en: "College of Intelligence and Computing, Tianjin University" },
      dates: { zh: "2024.09 – 2027.07（预计）", en: "2024.09 – 2027.07 (expected)" },
      logo: { src: "./assets/logos/tianjin-university.png", alt: { zh: "天津大学", en: "Tianjin University" }, width: 1.15 },
    },
    {
      title: { zh: "计算机科学与技术学士", en: "Bachelor’s in Computer Science and Technology" },
      organization: { zh: "哈尔滨工程大学，计算机科学与技术学院", en: "College of Computer Science and Technology, Harbin Engineering University" },
      dates: "2020.09 – 2024.07",
      logo: { src: "./assets/logos/harbin-engineering.png", alt: { zh: "哈尔滨工程大学", en: "Harbin Engineering University" }, width: 1.15 },
    },
  ],
  experience: [
    {
      title: { zh: "小红书 · AllSpark", en: "Xiaohongshu · AllSpark" },
      dates: { zh: "2026.07 – 至今", en: "2026.07 – Present" },
      logo: { src: "./assets/logos/xiaohongshu.png", alt: "", width: 1.2 },
      description: {
        zh: "大模型算法实习生 · 点点 AI 助手后训练、Agentic RL 与自适应思考",
        en: "LLM Algorithm Intern · Diandian AI assistant post-training, agentic RL, and adaptive thinking",
      },
    },
    {
      title: { zh: "字节跳动 · 剪映", en: "ByteDance · CapCut" },
      dates: "2026.03 – 2026.07",
      logo: { src: "./assets/logos/bytedance.png", alt: "", width: 3.4 },
      description: {
        zh: "大模型算法实习生 · 代码智能体后训练、D2C 与长程终端任务",
        en: "LLM Algorithm Intern · Code-agent post-training for D2C and long-horizon terminal tasks",
      },
    },
    {
      title: { zh: "美团 · LongCat Interaction", en: "Meituan · LongCat Interaction" },
      dates: "2025.07 – 2026.02",
      logo: { src: "./assets/logos/meituan.png", alt: "", width: 2.4 },
      description: {
        zh: "大模型算法实习生 · 客服大模型后训练、奖励建模与多轮强化学习",
        en: "LLM Algorithm Intern · Reward modeling and multi-turn RL for customer-service language models",
      },
    },
  ],
  openSource: {
    intro: {
      zh: "2023 年，我在华为 MindSpore 社区从事大语言模型相关的开源贡献和教程编写工作。",
      en: "In 2023, I contributed to open-source projects and wrote tutorials on large language models in Huawei’s MindSpore community.",
    },
    projects: [
      { title: "MindAct", url: "https://github.com/candle-org/MindAct", stars: 921, starBadge: "./assets/badges/mindact-stars.svg" },
      { title: "MindTinyRAG", url: "https://github.com/ResDream/MindTinyRAG", stars: 18, starBadge: "./assets/badges/mindtinyrag-stars.svg" },
      { title: "MindPilot", url: "https://github.com/ResDream/MindPilot", stars: 8, starBadge: "./assets/badges/mindpilot-stars.svg" },
    ],
  },
  reports: [],
  publications: [
    {
      title: "Turning Failures into Value: Negative Experience Replay for RLVR via Confidence Gating and Boundary Failure Sampling",
      authors: ["Jialiang Guo", "Fucheng Xiong", "Xu He", "Haodong Zhao", "Xingyang li", "Ke Zeng", "Xunliang Cai"],
      venue: "ACL 2026",
      paper: "https://aclanthology.org/2026.acl-long.1682/",
      description: {
        zh: "研究如何筛选和回放有价值的失败轨迹，以改善可验证奖励强化学习。",
        en: "Studies how to select and replay informative failed trajectories in reinforcement learning with verifiable rewards.",
      },
    },
    {
      title: "VANE: Guiding High-Value Exploration in RLVR via Outcome-Process Novelty Shaping",
      authors: [
        { name: "Xu He" },
        { name: "Jialiang Guo", equalContribution: true },
        { name: "Fucheng Xiong" },
        { name: "Haodong Zhao" },
        { name: "Xingyang Li" },
        { name: "Ke Zeng" },
        { name: "Xunliang Cai" },
      ],
      venue: "Findings of ACL 2026",
      paper: "https://aclanthology.org/2026.findings-acl.1434/",
      description: {
        zh: "利用结果和推理过程的新颖性，引导模型在稀疏奖励下探索新的正确解。",
        en: "Uses novelty in outcomes and reasoning paths to encourage the exploration of new correct solutions under sparse rewards.",
      },
    },
    {
      title: "ADKV: A Low-Overhead Adaptive Delta Quantization for KV Cache in LLM Inference",
      authors: ["Honghao Jia", "Zhenxing Li", "Jialiang Guo", "Jiacheng Gan"],
      venue: "NeurIPS 2026",
      paper: "https://neurips.cc/virtual/2026/poster/150885",
      description: {
        zh: "提出低开销的自适应差分量化方法，以降低大语言模型推理时的 KV 缓存开销。",
        en: "Introduces low-overhead adaptive delta quantization to reduce the KV cache overhead of large language model inference.",
      },
    },
    {
      title: "CausalForge: Dynamic Graph-Text Reasoning with Role-Based MCTS for LLMs",
      authors: ["Jialiang Guo", "Ruifang He", "Chang Liu", "Bo Wang"],
      description: {
        zh: "结合动态图文推理与角色化蒙特卡洛树搜索，以改善多步因果推理。",
        en: "Combines dynamic graph-text reasoning with role-based Monte Carlo tree search for multi-step causal reasoning.",
      },
    },
  ],
  morePublications: [],
  publicationNote: {
    zh: "目前另有 4 篇论文匿名在投。",
    en: "4 additional manuscripts are currently under anonymous review.",
  },
  honors: {
    competitions: [
      {
        dates: "2022",
        title: {
          zh: "中国大学生程序设计竞赛（CCPC）铜牌",
          en: "Bronze medal, China Collegiate Programming Contest (CCPC)",
        },
      },
      {
        dates: "2022",
        title: {
          zh: "国际大学生程序设计竞赛（ICPC）铜牌",
          en: "Bronze medal, International Collegiate Programming Contest (ICPC)",
        },
      },
      {
        dates: "2023",
        title: { zh: "挑战杯全国三等奖", en: "National third prize, Challenge Cup" },
      },
      {
        dates: "2024",
        title: { zh: "华为 ICT 大赛全国二等奖", en: "National second prize, Huawei ICT Competition" },
      },
      {
        dates: "2025",
        title: { zh: "CCF 开源创新大赛全国一等奖", en: "National first prize, CCF Open Source Innovation Competition" },
      },
    ],
    patents: [{ title: { zh: "授权专利 2 项", en: "2 granted patents" } }],
  },
  honorSummaries: {
    competitions: {
      zh: "累计获国家级奖项 10 余项、省部级奖项 20 余项。",
      en: "Received more than 10 national awards and more than 20 provincial or ministerial awards in total.",
    },
  },
  talks: [],
  services: {
    journals: [],
    spc: [],
    pc: [],
  },
  visitors: {
    mapUrl: "",
    mapImage: "",
  },
};
