export interface FocusArea {
  title: string;
  description: string;
  icon: "Bot" | "TrendingUp" | "BarChart3" | "ShieldCheck";
}

export interface ApproachStep {
  title: string;
  description: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface SoftSkill {
  name: string;
  description: string;
  evidence: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  leetcode: string;
  summary: string;
  availability: string;
  positioning: string;
  narrative: string[];
  focusAreas: FocusArea[];
  approach: ApproachStep[];
}

export type SkillLevel = "Advanced" | "Proficient" | "Working";

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  evidence: string;
  skills: { name: string; level?: SkillLevel; highlight?: boolean }[];
}

export interface Project {
  id: string;
  title: string;
  category: 'Agentic AI & Risk' | 'Machine Learning' | 'Data Science & Analytics' | 'Intelligent Systems';
  date: string;
  domain: string;
  role: string;
  duration: string;
  description: string;
  problem: string;
  bullets: string[];
  outcome: string;
  metrics: Metric[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  duration: string;
  score: string;
  highlights?: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  category: string;
}

export interface Achievement {
  title: string;
  date: string;
  description: string;
  type: 'achievement' | 'volunteering';
  badge: string;
}

export const portfolioData = {
  personal: {
    name: "Niraj Kumar",
    role: "AI Engineer & ML Specialist | Data Science & Risk Consultant",
    tagline: "Building agentic AI systems and data products whose answers can be checked.",
    email: "kumarniraj11045@gmail.com",
    phone: "+91-9709678176",
    location: "Punjab / Bihar, India",
    linkedin: "https://www.linkedin.com/in/kumarniraj04/",
    github: "https://github.com/niraj987",
    leetcode: "https://leetcode.com/u/kumarniraj11045/",
    summary: `Computer Science Engineer working on agentic AI, machine learning engineering, data science and analytics. Built a six-agent financial intelligence platform with LangGraph, an autonomous Gemini savings agent, and machine learning pipelines for fraud detection and customer analytics. 200+ Data Structures & Algorithms problems solved in Java on LeetCode. Looking for roles where the work is judged on the quality of the decision it supports.`,
    availability: "Actively available for AI Engineer, ML Engineer, Data Scientist, Data Analyst, and Risk Consultant roles.",

    positioning:
      "I build AI systems that have to justify their answers: multi-agent pipelines in which every claim traces back to a source, and analytics in which a number arrives with the reasoning behind it.",

    narrative: [
      "I am a final-year Computer Science and Engineering student at Lovely Professional University, working at the point where a model stops being an experiment and becomes something a team can act on: a report an analyst can defend, a savings plan a user can follow, a fraud score that arrives with its evidence.",
      "Earnings Desk, my main project, coordinates six specialised agents to turn a long earnings report into revenue analysis, risk notes and an outlook, with every claim traced back to the statement it came from. Alongside it I built Budget Buddy, an autonomous Gemini agent that rebuilds a savings plan when a user falls behind, and machine learning pipelines for fraud detection and customer analytics.",
      "The work I enjoy is the middle layer most demos skip: defining agent roles and data contracts, choosing the metric that actually measures the decision, cleaning data until the analysis holds, and writing the explanation that makes the result usable. I work end to end, and I document limitations rather than hide them.",
    ],

    focusAreas: [
      {
        title: "Agentic AI Engineering",
        description:
          "Multi-agent systems with explicit state, tool contracts and claim-level verification, so an autonomous workflow stays inspectable.",
        icon: "Bot"
      },
      {
        title: "Applied Machine Learning",
        description:
          "Gradient-boosted and isolation-based models for imbalanced problems, evaluated on the metric the decision actually depends on.",
        icon: "TrendingUp"
      },
      {
        title: "Financial Intelligence",
        description:
          "Turning filings and transaction data into revenue analysis, risk notes and scenarios a non-technical reader can follow.",
        icon: "ShieldCheck"
      },
      {
        title: "Data Foundations",
        description:
          "The half that makes everything else trustworthy: ingestion, cleaning, missing-data handling, SQL modelling and documentation.",
        icon: "BarChart3"
      }
    ],

    approach: [
      {
        title: "Frame the decision",
        description:
          "Start from the decision the system must support — who acts on the output, what a wrong answer costs, and what evidence would make it credible."
      },
      {
        title: "Design before building",
        description:
          "Sketch agent roles, tool boundaries and data contracts first. Most agent failures are architecture failures, not prompt failures."
      },
      {
        title: "Build, then measure",
        description:
          "Instrument the pipeline, compare against baselines, and validate with a metric tied to the original decision."
      },
      {
        title: "Explain and hand over",
        description:
          "Document assumptions, limits and failure modes. An unexplained model is an unfinished one."
      }
    ]
  } as PersonalInfo,

  skillCategories: [
    {
      title: "Agentic AI & GenAI",
      description: "Multi-agent orchestration, retrieval and LLM tooling",
      icon: "Bot",
      evidence: "Applied in Earnings Desk (6 LangGraph agents) and Budget Buddy (Gemini tool chaining).",
      skills: [
        { name: "Agentic AI", level: "Advanced", highlight: true },
        { name: "LangGraph Multi-Agent", level: "Advanced", highlight: true },
        { name: "LangChain", level: "Advanced", highlight: true },
        { name: "Autonomous Tool Chaining", level: "Advanced", highlight: true },
        { name: "Plan-Act-Observe Workflows", level: "Advanced", highlight: true },
        { name: "Retrieval-Augmented Generation (RAG)", level: "Proficient", highlight: true },
        { name: "Google Gemini API", level: "Proficient", highlight: true },
        { name: "Prompt Architecture", level: "Proficient", highlight: false },
        { name: "Embedding Models", level: "Proficient", highlight: false },
        { name: "LangSmith / LangFuse Tracing", level: "Working", highlight: false }
      ]
    },
    {
      title: "Machine Learning",
      description: "Supervised learning, imbalanced data and model evaluation",
      icon: "TrendingUp",
      evidence: "Applied in the credit-card fraud detection pipeline and customer analytics work.",
      skills: [
        { name: "Scikit-learn", level: "Advanced", highlight: true },
        { name: "LightGBM & XGBoost", level: "Advanced", highlight: true },
        { name: "Feature Engineering", level: "Advanced", highlight: true },
        { name: "SMOTE & Imbalanced Data", level: "Proficient", highlight: true },
        { name: "Random Forest", level: "Advanced", highlight: true },
        { name: "Isolation Forest (Anomaly Detection)", level: "Proficient", highlight: true },
        { name: "SHAP Explainability", level: "Proficient", highlight: true },
        { name: "Model Evaluation (PR-AUC, Recall)", level: "Proficient", highlight: false },
        { name: "Hypothesis Testing", level: "Proficient", highlight: false }
      ]
    },
    {
      title: "Data Science & Analytics",
      description: "Data processing, statistics and business intelligence",
      icon: "BarChart3",
      evidence: "Applied across crypto, e-commerce and healthcare analytics projects.",
      skills: [
        { name: "Python", level: "Advanced", highlight: true },
        { name: "Pandas & Polars", level: "Advanced", highlight: true },
        { name: "Exploratory Data Analysis (EDA)", level: "Advanced", highlight: true },
        { name: "Data Cleaning & Imputation", level: "Advanced", highlight: false },
        { name: "SQL Query Optimization", level: "Advanced", highlight: true },
        { name: "NumPy", level: "Proficient", highlight: false },
        { name: "Data Visualization", level: "Proficient", highlight: true },
        { name: "Power BI Dashboards", level: "Proficient", highlight: true },
        { name: "Time Series Analysis", level: "Proficient", highlight: false }
      ]
    },
    {
      title: "Core CS & Algorithms",
      description: "Algorithmic problem-solving and software engineering",
      icon: "Code2",
      evidence: "Built through 200+ LeetCode problems in Java and full-stack project work.",
      skills: [
        { name: "Data Structures & Algorithms", level: "Advanced", highlight: true },
        { name: "Java (200+ LeetCode)", level: "Advanced", highlight: true },
        { name: "Python", level: "Advanced", highlight: true },
        { name: "Dynamic Programming", level: "Proficient", highlight: true },
        { name: "Graph Algorithms (BFS/DFS)", level: "Proficient", highlight: true },
        { name: "JavaScript", level: "Proficient", highlight: true },
        { name: "SQL", level: "Advanced", highlight: true },
        { name: "C / C++", level: "Working", highlight: false },
        { name: "HTML & CSS", level: "Proficient", highlight: false }
      ]
    },
    {
      title: "Platforms & Tooling",
      description: "Frameworks, databases, deployment and delivery tooling",
      icon: "Wrench",
      evidence: "Used across all projects, from notebooks to the deployed Earnings Desk dashboard.",
      skills: [
        { name: "Git & GitHub", level: "Advanced", highlight: true },
        { name: "Jupyter Notebook", level: "Advanced", highlight: false },
        { name: "VS Code", level: "Advanced", highlight: false },
        { name: "Flask & FastAPI", level: "Proficient", highlight: true },
        { name: "Node.js & Express", level: "Proficient", highlight: true },
        { name: "SQLite & MySQL", level: "Proficient", highlight: true },
        { name: "Vector DB (Chroma, Pinecone, Weaviate)", level: "Proficient", highlight: true },
        { name: "Power BI & Excel", level: "Proficient", highlight: true },
        { name: "Vercel & GitHub Pages", level: "Proficient", highlight: false }
      ]
    }
  ] as SkillCategory[],

  softSkills: [
    {
      name: "Written communication",
      description:
        "Explaining what a system does, what it assumes and where it breaks — in writing, without hedging.",
      evidence: "Wrote the description, claims and limitations for Earnings Desk and Budget Buddy."
    },
    {
      name: "Structuring ambiguity",
      description:
        "Turning an open brief into named components, a data contract and a measurable success condition before writing code.",
      evidence: "Split an open 'financial intelligence platform' goal into six agent roles and their interfaces."
    },
    {
      name: "Ownership & delivery discipline",
      description:
        "Shipping end-to-end on a schedule: data, model, interface, documentation. No hand-off gaps.",
      evidence: "Eight completed projects delivered alongside a full-time engineering degree."
    },
    {
      name: "Cross-functional collaboration",
      description:
        "Working with people who hold different context — engineers, analysts, domain reviewers — and aligning on what correct means.",
      evidence: "Team coursework and AI/ML community involvement at LPU; open-source contributions."
    },
    {
      name: "Teaching & knowledge transfer",
      description:
        "Making an unfamiliar method usable by others: short explanations, worked examples and honest caveats.",
      evidence: "Explains architectures through this site's conversational guide; education outreach volunteering."
    },
    {
      name: "Domain adaptability",
      description:
        "Moving a familiar toolkit into an unfamiliar industry by learning its vocabulary and constraints quickly.",
      evidence: "Delivered analytics across fintech, telecom, e-commerce, healthcare and crypto with one Python/SQL stack."
    }
  ] as SoftSkill[],

  projects: [
    {
      id: "earnings-desk",
      title: "Earnings Desk — Multi-Agent Financial Intelligence Platform",
      category: "Agentic AI & Risk",
      date: "Nov '26",
      domain: "Equity research · Financial intelligence",
      role: "Solo architect & developer",
      duration: "12 weeks",
      description:
        "A financial intelligence platform where six specialised LangGraph agents extract filing data, analyse revenue, assess risk and draft an outlook — then hand back a report you can click through, claim by claim.",
      problem:
        "Reading an earnings report is slow, repetitive work, and a summary you cannot audit is not usable for a decision. If an agent says revenue grew, an analyst has to be able to see which line of which statement that came from — otherwise the speed gain is just unverified text.",
      bullets: [
        "Architected the platform on LangGraph with six specialised agents covering financial data extraction, revenue analysis, risk assessment and business outlook generation.",
        "Added claim-level verification and evidence-backed insights, so each statement in a generated report links back to the source it was drawn from.",
        "Built the working surface as well as the agents: natural-language Q&A, what-if simulations, claim tracing and persistent report management in a full-stack dashboard."
      ],
      outcome:
        "A user asks a question about a filing and receives an answer with every claim traced to its source, can run a what-if scenario on the numbers, and can save the report to return to later.",
      metrics: [
        { label: "Coordinated agents", value: "6" },
        { label: "Verification", value: "Claim-level, source-linked" },
        { label: "Delivery", value: "Deployed full-stack app" }
      ],
      techStack: [
        "Python",
        "LangGraph",
        "LangChain",
        "React",
        "Node.js",
        "Express.js",
        "SQLite",
        "JavaScript",
        "Vite",
        "Tailwind CSS"
      ],
      image: "/projects/earnings-desk.jpg",
      githubUrl: "https://github.com/niraj987/earnings-desk",
      liveUrl: "https://earningsdesk-two.vercel.app/",
      featured: true
    },
    {
      id: "budget-buddy-gemini",
      title: "Budget Buddy — Autonomous Gemini AI Savings Agent",
      category: "Agentic AI & Risk",
      date: "Aug '26",
      domain: "Personal finance · Conversational agents",
      role: "Solo developer",
      duration: "6 weeks",
      description:
        "An autonomous savings agent built on the Google Gemini API that runs a Plan-Act-Observe loop with tool chaining to rebuild a savings goal the user has fallen behind on.",
      problem:
        "People abandon savings goals quietly: they fall behind once, decide the goal is no longer reachable, and stop depositing. A static tracker reports the shortfall; it does not say what to do about it.",
      bullets: [
        "Built the agent on the Google Gemini API, letting users set goals, log deposits, monitor progress and receive personalised catch-up plans.",
        "Orchestrated a Plan-Act-Observe workflow with tool chaining, so the agent evaluates progress itself and generates an accelerated three-month recovery strategy when the user falls behind.",
        "Automated the savings arithmetic — deadlines, expected progress, shortfalls, remaining balances, revised monthly targets — over persistent transaction history."
      ],
      outcome:
        "The agent reads the transaction history, computes expected progress against the deadline, detects the gap and returns a concrete revised plan with new monthly targets instead of a warning.",
      metrics: [
        { label: "Recovery plan", value: "3 months" },
        { label: "Agent loop", value: "Plan–Act–Observe" },
        { label: "State", value: "Persistent history" }
      ],
      techStack: [
        "Google Gemini API",
        "Python",
        "Flask",
        "JavaScript",
        "HTML5",
        "CSS3",
        "JSON"
      ],
      image: "/projects/budget-buddy.jpg",
      githubUrl: "https://github.com/niraj987/budget-buddy",
      featured: true
    },
    {
      id: "portfolio-guide-agent",
      title: "Interactive 3D Portfolio Guide Agent",
      category: "Intelligent Systems",
      date: "Sep '26",
      domain: "Web · Conversational interfaces",
      role: "Solo developer",
      duration: "4 weeks",
      description:
        "This site: a portfolio that answers questions in place, grounded in the same structured data that renders the page, with a real-time 3D avatar that signals agent state.",
      problem:
        "Recruiters skim. A static page makes them hunt for the answer to one specific question — does this person work on agentic AI? — and most leave before they find it.",
      bullets: [
        "Built an interactive 3D avatar with Three.js: procedural floating motion, cursor-tracking head tilt, and status pulses tied to the agent's state.",
        "Wired a guide agent that resolves questions about agentic AI, machine learning, analytics and background against the site's own data rather than free-form generation.",
        "Kept the answers fast with a local intent-matching layer, a Next.js API route for anything heavier, and a floating widget available on every section."
      ],
      outcome:
        "Visitors get a direct answer to a specific question and are routed to the relevant project or section, while the avatar shows whether the agent is idle, thinking or responding.",
      metrics: [
        { label: "Rendering", value: "Real-time WebGL" },
        { label: "Answers", value: "Grounded in site data" },
        { label: "Surface", value: "In-page + widget" }
      ],
      techStack: ["Three.js", "TypeScript", "Next.js", "React", "Tailwind CSS"],
      image: "/projects/portfolio-guide.jpg",
      githubUrl: "https://github.com/niraj987/Niraj-Portfolio-App",
      featured: true
    },
    {
      id: "healthsphere-ai",
      title: "HealthSphere AI — Multi-Disease Clinical Decision Support",
      category: "Intelligent Systems",
      date: "Dec '25",
      domain: "Healthcare · Clinical decision support",
      role: "Solo developer",
      duration: "6 weeks",
      description:
        "A clinical decision-support application covering multiple disease screening flows, with a FastAPI backend serving predictions and a React 19 interface for clinicians.",
      problem:
        "Screening logic spread across separate tools slows a clinician down and makes the reasoning hard to follow. A support tool has to show how a risk estimate was reached, not just present a label.",
      bullets: [
        "Designed a multi-disease screening flow with a FastAPI service handling the model and data layer.",
        "Built the clinician-facing interface in React 19, keeping each prediction tied to the inputs that produced it.",
        "Shipped as a deployed web application rather than a notebook, so the workflow can be tested end to end."
      ],
      outcome:
        "A working, deployed screening tool where a clinician enters patient inputs and receives a risk result with the contributing factors visible next to it.",
      metrics: [
        { label: "Scope", value: "Multi-disease screening" },
        { label: "Backend", value: "FastAPI" },
        { label: "Status", value: "Deployed" }
      ],
      techStack: ["Python", "FastAPI", "React 19", "JavaScript", "REST API"],
      image: "/projects/healthsphere.jpg",
      githubUrl: "https://github.com/niraj987/healthsphere-ai",
      liveUrl: "https://healthsphere-ai-mauve.vercel.app",
      featured: false
    },
    {
      id: "credit-card-fraud",
      title: "Credit Card Fraud Detection Pipeline",
      category: "Machine Learning",
      date: "Jul '25",
      domain: "Financial crime · Fraud detection",
      role: "Data scientist (solo)",
      duration: "4 weeks",
      description:
        "A machine learning pipeline for heavily imbalanced transaction data, comparing resampling strategies and tree-based and anomaly-detection models with proper evaluation.",
      problem:
        "Fraud is a fraction of a percent of transactions, so a model that predicts 'not fraud' every time scores over 99% accuracy and catches nothing. The whole problem is choosing the right metric and making the rare class learnable.",
      bullets: [
        "Handled class imbalance with SMOTE and compared Random Forest against Isolation Forest for anomaly detection.",
        "Evaluated with precision, recall and PR-AUC instead of accuracy, so the reported numbers reflect fraud caught rather than volume classified.",
        "Documented the pipeline end to end — preprocessing, resampling, model comparison and threshold choice."
      ],
      outcome:
        "A reproducible pipeline that ranks transactions by fraud risk and reports how much fraud it catches at a given alert budget, rather than a misleading accuracy figure.",
      metrics: [
        { label: "Imbalance", value: "SMOTE" },
        { label: "Models", value: "Random Forest · Isolation Forest" },
        { label: "Metric focus", value: "Precision / recall" }
      ],
      techStack: ["Python", "Scikit-learn", "Pandas", "NumPy", "SMOTE", "Matplotlib"],
      image: "/projects/fraud-detection.jpg",
      githubUrl: "https://github.com/niraj987/Credit-card-fraud-Detection",
      featured: false
    },
    {
      id: "crypto-analysis",
      title: "Cryptocurrency Market Volatility & Predictive Insights",
      category: "Data Science & Analytics",
      date: "Feb '25",
      domain: "Capital markets · Market analytics",
      role: "Data analyst (solo)",
      duration: "4 weeks",
      description:
        "A financial analytics framework studying cross-token price movement, liquidity patterns and the risk-adjusted behaviour of major crypto assets.",
      problem:
        "Crypto price series are noisy, non-stationary and full of outlier days. Naive summary statistics look rigorous and mislead — especially when the question is whether an asset actually rewarded its risk.",
      bullets: [
        "Analysed multi-year historical series across Bitcoin, Ethereum and major altcoins using rolling statistics and Sharpe ratio evaluation.",
        "Built automated cleaning and anomaly-detection pipelines to handle extreme market days without discarding the signal inside them.",
        "Produced dashboards of volume shifts, volatility clusters and moving-average cross signals."
      ],
      outcome:
        "A reproducible analytics pipeline: cleaned multi-year series, rolling volatility and Sharpe measures per asset, and charts where volatility clustering is legible rather than averaged away.",
      metrics: [
        { label: "Coverage", value: "Multi-year series" },
        { label: "Measures", value: "Rolling vol · Sharpe" },
        { label: "Assets", value: "BTC · ETH · alts" }
      ],
      techStack: ["Python", "Pandas", "Matplotlib", "Statistical Modeling", "Financial Analytics"],
      githubUrl: "https://github.com/niraj987/crypto-analysis",
      image: "/projects/crypto-analysis.jpg",
      featured: false
    },
    {
      id: "ecommerce-ab-testing",
      title: "E-commerce A/B Testing & Conversion Analysis",
      category: "Data Science & Analytics",
      date: "Mar '25",
      domain: "E-commerce · Experimentation",
      role: "Data analyst (solo)",
      duration: "3 weeks",
      description:
        "An experiment analysis of a storefront test: estimating the effect of a variant on conversion, separating real lift from noise, and stating the sample size the conclusion depends on.",
      problem:
        "A test that 'looks better' is not a test that won. Without a pre-declared metric and an honest read of variance, teams ship changes that made no difference — or stop tests that were working.",
      bullets: [
        "Compared control and variant conversion with hypothesis testing, checking the distributional assumptions behind the test.",
        "Quantified uncertainty around the effect size and interpreted it against the business threshold for shipping.",
        "Broken results down by segment to check whether an average lift was hiding opposite movements."
      ],
      outcome:
        "A clear decision record: the observed effect, the interval around it, and whether it clears the bar for a rollout — with the segment caveats written down.",
      metrics: [
        { label: "Method", value: "Hypothesis testing" },
        { label: "Focus", value: "Effect size + interval" },
        { label: "Extra", value: "Segment breakdown" }
      ],
      techStack: ["Python", "Pandas", "SciPy", "Statistics", "Jupyter Notebook"],
      image: "/projects/ab-testing.jpg",
      githubUrl: "https://github.com/niraj987/ecommerce-ab-testing-analysis",
      featured: false
    },
    {
      id: "healthcare-analytics",
      title: "Healthcare Diagnostics & Clinical Risk Intelligence",
      category: "Data Science & Analytics",
      date: "Jan '25",
      domain: "Healthcare · Clinical analytics",
      role: "Data analyst (solo)",
      duration: "4 weeks",
      description:
        "An epidemiological and diagnostic analysis identifying early biomarkers and health risk indicators to support earlier clinical intervention.",
      problem:
        "Clinical datasets arrive inconsistent, incomplete and heterogeneous. Unexamined missingness produces confident but wrong risk signals — and those signals get acted on.",
      bullets: [
        "Ran hypothesis testing and correlation analysis to isolate clinical variables with a defensible association to outcome.",
        "Built visualisations of health trends and patient risk clusters to support earlier intervention.",
        "Standardised heterogeneous medical datasets with explicit missing-data imputation and outlier handling."
      ],
      outcome:
        "A documented, cleaned dataset with tested risk associations and a visual picture of patient risk clusters, plus a record of every imputation decision so the analysis can be challenged.",
      metrics: [
        { label: "Data handling", value: "Imputation + outliers" },
        { label: "Analysis", value: "Hypothesis testing" },
        { label: "Output", value: "Risk cluster visuals" }
      ],
      techStack: ["Python", "Pandas", "Seaborn", "Statistics", "Hypothesis Testing"],
      githubUrl: "https://github.com/niraj987/HealthCare-Data-analysis",
      image: "/projects/healthcare-analytics.jpg",
      featured: false
    }
  ] as Project[],

  experience: [
    {
      id: "data-science-analytics",
      title: "Data Science & Analytics",
      subtitle: "Applied analytics practice built across academic projects, formal training and coursework",
      period: "2025 — 2026",
      intro:
        "Analytics work that starts from the decision a stakeholder has to make and works backwards: clean the data, test the assumption, quantify the uncertainty, then present the result in a form that can be challenged.",
      groups: [
        {
          label: "Selected projects",
          items: [
            "Crypto market volatility — rolling statistics, volatility clustering and Sharpe-ratio comparison across Bitcoin, Ethereum and major altcoins.",
            "E-commerce A/B testing — effect size with confidence intervals, distributional checks and segment-level breakdowns.",
            "Healthcare risk analysis — missing-data imputation, hypothesis testing and identification of early risk indicators."
          ]
        },
        {
          label: "Competencies",
          items: [
            "Exploratory data analysis and statistical inference",
            "Hypothesis testing and effect-size estimation",
            "Data cleaning, imputation and outlier handling",
            "Dashboard design and data visualisation",
            "Predictive analysis and model evaluation"
          ]
        },
        {
          label: "Tools",
          items: ["Python", "Pandas", "Polars", "SQL", "Power BI", "Excel", "Jupyter Notebook"]
        },
        {
          label: "Training",
          items: [
            "LPU — Data Analytics & Business Intelligence training (Jun – Jul 2025)",
            "The Complete Data Analyst Bootcamp — Udemy (May 2025)"
          ]
        }
      ]
    }
  ],

  education: [
    {
      institution: "Lovely Professional University (LPU)",
      location: "Punjab, India",
      degree: "Bachelor of Technology - Computer Science and Engineering",
      duration: "Since Aug '23",
      score: "CGPA: 7.4",
      highlights: [
        "Core focus on Artificial Intelligence, Machine Learning, Data Science and Algorithmic Problem Solving.",
        "Active contributor to AI/ML research groups, coding communities and open-source initiatives."
      ]
    },
    {
      institution: "Chattradhari High School",
      location: "Dalsinghsarai, Bihar",
      degree: "Senior Secondary (Intermediate)",
      duration: "Apr '19 - Mar '21",
      score: "82.6%",
      highlights: ["Rigorous foundation in Mathematics, Physics and Analytical Sciences."]
    },
    {
      institution: "Chattradhari High School",
      location: "Dalsinghsarai, Bihar",
      degree: "Secondary School (Matriculate)",
      duration: "Apr '18 - Mar '19",
      score: "80.8%",
      highlights: ["Distinction in Mathematics and Science."]
    }
  ] as Education[],

  training: [
    {
      institution: "Lovely Professional University (LPU)",
      location: "Punjab, India",
      duration: "Jun '25 - Jul '25",
      title: "Core Data Analytics & Business Intelligence Training",
      bullets: [
        "Learned core data analytics techniques by collecting, cleaning and processing datasets using Python, Excel and MySQL.",
        "Created interactive visual dashboards in Power BI and applied analytical methods to interpret trends and support decisions.",
        "Covered: Power BI, MySQL, Excel, Python, Exploratory Data Analysis, Visualizations and Dashboards."
      ]
    }
  ],

  certificates: [
    {
      title: "Risk Management Specialization",
      issuer: "Coursera",
      date: "Mar '26",
      category: "Risk & Finance"
    },
    {
      title: "The Complete Data Analyst Bootcamp",
      issuer: "Udemy",
      date: "May '25",
      category: "Data Science"
    },
    {
      title: "Computer Communications",
      issuer: "Coursera",
      date: "Oct '24",
      category: "Networking"
    },
    {
      title: "Introduction to Hardware and Operating Systems",
      issuer: "Coursera",
      date: "Sep '24",
      category: "Computer Systems"
    },
    {
      title: "The Bits and Bytes of Computer Networking",
      issuer: "Coursera",
      date: "Sep '24",
      category: "Networking"
    },
    {
      title: "Excel Dashboard for Beginners",
      issuer: "Simplilearn",
      date: "Apr '24",
      category: "Analytics"
    },
    {
      title: "Learning Python for Data Analysis and Visualization Ver 1",
      issuer: "Udemy",
      date: "Feb '24",
      category: "Python & Data"
    }
  ] as Certificate[],

  achievements: [
    {
      title: "Solved 200+ DSA Problems in Java on LeetCode",
      date: "Aug '26",
      description:
        "Worked through Dynamic Programming, Graph Theory, Trees, Recursion, Two-Pointers and Binary Search with attention to time and space complexity.",
      type: "achievement",
      badge: "LeetCode 200+"
    },
    {
      title: "Community Outreach & Social Impact Volunteering",
      date: "Jun '24",
      description:
        "Played a key role in delivering healthcare access, nutritional supplies and educational programmes to underprivileged communities with Mother Teresa Sanstha.",
      type: "volunteering",
      badge: "Mother Teresa Sanstha"
    }
  ] as Achievement[],

  faqs: [
    {
      q: "What are your core technical strengths?",
      a: "Agentic AI (LangGraph, LangChain, Gemini API, RAG), machine learning for imbalanced problems (Scikit-learn, LightGBM, SMOTE, Isolation Forest), and analytics with Python, Pandas, SQL and Power BI."
    },
    {
      q: "Are you available for hiring or internships?",
      a: "Yes — I am actively available for AI Engineer, ML Engineer, Data Scientist, Data Analyst and Risk Consultant roles. Reach me at kumarniraj11045@gmail.com or +91-9709678176."
    },
    {
      q: "Tell me about your Earnings Desk project.",
      a: "It is a financial intelligence platform built on LangGraph with six specialised agents that extract, analyse and assess earnings data. Every claim in a generated report traces back to the source it came from, and the dashboard supports natural-language Q&A, what-if simulations and saved reports."
    },
    {
      q: "What is your experience in data science and analytics?",
      a: "My analytics work covers three applied studies: crypto market volatility using rolling statistics and Sharpe ratios, e-commerce A/B testing with effect sizes, confidence intervals and segment breakdowns, and healthcare risk analysis built on imputation and hypothesis testing. The methods are exploratory data analysis, statistical inference, data cleaning and predictive analysis; the tooling is Python, Pandas, Polars, SQL, Power BI and Excel, supported by LPU's Data Analytics & Business Intelligence training and The Complete Data Analyst Bootcamp on Udemy."
    }
  ]
};
