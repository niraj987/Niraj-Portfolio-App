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
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: string;
  skills: { name: string; level?: string; highlight?: boolean }[];
}

export interface Project {
  id: string;
  title: string;
  category: 'Agentic AI & Risk' | 'Machine Learning' | 'Data Science & Analytics' | 'Intelligent Systems';
  date: string;
  description: string;
  bullets: string[];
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
    tagline: "Architecting autonomous agentic AI systems and quantitative risk intelligence.",
    email: "kumarniraj11045@gmail.com",
    phone: "+91-9709678176",
    location: "Punjab / Bihar, India",
    linkedin: "https://www.linkedin.com/in/kumarniraj04/",
    github: "https://github.com/niraj987",
    leetcode: "https://leetcode.com/u/kumarniraj11045/",
    summary: `Computer Science Engineer specialized in AI & GenAI, Agentic AI, Machine Learning Engineering, Data Science, Data Analysis, and Financial Risk Consulting. Proven track record architecting autonomous multi-agent systems with LangGraph, LangChain, Google Gemini API, and LightGBM predictive models with SHAP explainability. Over 200+ Data Structures & Algorithms solved on LeetCode in Java. Driven to engineer reliable, scalable intelligent systems and turn complex data into quantitative strategic advantage.`,
    availability: "Actively available for AI Engineer, ML Engineer, Data Scientist, Data Analyst, and Risk Consultant roles."
  } as PersonalInfo,

  skillCategories: [
    {
      title: "Agentic AI & GenAI Technologies",
      description: "Autonomous multi-agent orchestration, LLM architectures & RAG",
      icon: "Bot",
      skills: [
        { name: "Agentic AI", highlight: true },
        { name: "LangGraph Multi-Agent", highlight: true },
        { name: "LangChain", highlight: true },
        { name: "Retrieval-Augmented Generation (RAG)", highlight: true },
        { name: "Google Gemini API", highlight: true },
        { name: "Model Context Protocol (MCP)", highlight: true },
        { name: "LangSmith Tracing", highlight: false },
        { name: "Autonomous Tool Chaining", highlight: true },
        { name: "Plan-Act-Observe Workflows", highlight: true },
        { name: "Prompt Architecture", highlight: false }
      ]
    },
    {
      title: "Machine Learning & Risk Consulting",
      description: "Supervised & unsupervised learning, explainable AI, stress-testing",
      icon: "TrendingUp",
      skills: [
        { name: "LightGBM & XGBoost", highlight: true },
        { name: "SHAP Explainability", highlight: true },
        { name: "Credit Risk Modeling", highlight: true },
        { name: "Basel III / IV Compliance", highlight: true },
        { name: "CCAR Stress Testing", highlight: true },
        { name: "Scikit-learn", highlight: true },
        { name: "Expected Credit Loss (ECL)", highlight: true },
        { name: "Fairness & Bias Auditing", highlight: false },
        { name: "Feature Engineering", highlight: false }
      ]
    },
    {
      title: "Data Science, EDA & Analytics",
      description: "High-dimensional data processing, statistical modeling & BI",
      icon: "Layout",
      skills: [
        { name: "Python", highlight: true },
        { name: "Pandas & Polars", highlight: true },
        { name: "NumPy", highlight: false },
        { name: "Exploratory Data Analysis (EDA)", highlight: true },
        { name: "Statistical Hypothesis Testing", highlight: true },
        { name: "Power BI Executive Dashboards", highlight: true },
        { name: "SQL Query Optimization", highlight: true },
        { name: "Data Cleaning & Sanitation", highlight: false },
        { name: "Time Series Analysis", highlight: false }
      ]
    },
    {
      title: "Core CS & Algorithmic Foundations",
      description: "Algorithmic problem-solving & rigorous software engineering",
      icon: "Code2",
      skills: [
        { name: "Java (200+ LeetCode DSA)", highlight: true },
        { name: "Dynamic Programming", highlight: true },
        { name: "Graph Algorithms (BFS/DFS)", highlight: true },
        { name: "Trees & Binary Search", highlight: false },
        { name: "Python", highlight: true },
        { name: "C / C++", highlight: false },
        { name: "SQL", highlight: true },
        { name: "Data Structures & Algorithms", highlight: true }
      ]
    },
    {
      title: "Platforms, Databases & Tools",
      description: "ML engineering pipelines, databases & cloud tooling",
      icon: "Wrench",
      skills: [
        { name: "GitHub & Git", highlight: true },
        { name: "MySQL Workbench", highlight: true },
        { name: "Vector DB (Chroma/FAISS)", highlight: true },
        { name: "Power BI", highlight: true },
        { name: "Jupyter Notebook", highlight: false },
        { name: "VS Code", highlight: false },
        { name: "Kaggle", highlight: false },
        { name: "Excel Advanced Modeling", highlight: false }
      ]
    },
    {
      title: "Professional & Strategic Leadership",
      description: "Analytical decision-making and cross-functional leadership",
      icon: "Users",
      skills: [
        { name: "Quantitative Problem-Solving", highlight: true },
        { name: "Risk Management", highlight: true },
        { name: "Strategic Communication", highlight: true },
        { name: "Cross-Functional Collaboration", highlight: false },
        { name: "Adaptability", highlight: false },
        { name: "Leadership", highlight: false }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "credit-risk-suite",
      title: "Multi-Agent Credit Risk & Financial Intelligence Suite",
      category: "Agentic AI & Risk",
      date: "Oct '26",
      description: "An enterprise-grade autonomous AI credit risk ecosystem coordinating five specialized agents to automate borrower verification, fraud detection, and credit scoring with regulatory compliance.",
      bullets: [
        "Architected an AI-powered credit risk assessment system using Python and LangGraph, coordinating five specialized agents to automate borrower verification, fraud detection, and loan evaluation.",
        "Developed LightGBM-based predictive models with SHAP explainability to estimate default probability, calculate expected credit loss (ECL), and isolate key risk factors.",
        "Integrated RAG-based regulatory compliance analysis, fairness auditing, and CCAR stress testing to detect lending bias, assess financial volatility, and output explainable audit trails."
      ],
      techStack: [
        "LangGraph",
        "LangChain",
        "Python",
        "LightGBM",
        "SHAP",
        "RAG",
        "Vector DB",
        "Pandas",
        "Scikit-learn",
        "Basel III/IV",
        "CCAR"
      ],
      githubUrl: "https://github.com/niraj987",
      featured: true
    },
    {
      id: "budget-buddy-gemini",
      title: "Budget Buddy – Autonomous Gemini AI Savings Agent",
      category: "Agentic AI & Risk",
      date: "Aug '26",
      description: "Autonomous financial savings agent powered by Google Gemini API orchestrating a Plan-Act-Observe workflow with intelligent tool chaining for personalized financial recovery.",
      bullets: [
        "Engineered an autonomous AI-powered financial savings agent using Google Gemini API, enabling users to set goals, log deposits, monitor progress, and receive personalized catch-up plans.",
        "Orchestrated a Plan-Act-Observe workflow with autonomous tool chaining, allowing the agent to automatically evaluate savings progress and generate accelerated 3-month recovery strategies when users fall behind schedule.",
        "Automated intelligent savings calculations by tracking deadlines, expected progress, shortfalls, remaining balances, and revised monthly targets through persistent transaction history."
      ],
      techStack: [
        "Google Gemini API",
        "Python",
        "Flask",
        "Plan-Act-Observe",
        "JSON",
        "Autonomous Agents"
      ],
      githubUrl: "https://github.com/niraj987",
      featured: true
    },
    {
      id: "portfolio-guide-agent",
      title: "Interactive 3D Portfolio Guide Agent",
      category: "Intelligent Systems",
      date: "Nov '26",
      description: "Conversational agent architecture featuring real-time 3D WebGL avatar rendering and contextual NLP query resolution to guide recruiters through AI, ML, Data Science, and Risk consulting capabilities.",
      bullets: [
        "Engineered an interactive 3D robot avatar using Three.js with procedural floating physics, cursor-tracking head tilt, glowing eye visor, and audio-reactive status pulses.",
        "Integrated an intelligent portfolio guide conversational agent answering queries regarding Agentic AI, Machine Learning, Risk Consulting, and data modeling.",
        "Built modular Node.js API endpoints for low-latency query resolution and real-time knowledge matching."
      ],
      techStack: [
        "Three.js",
        "Conversational AI",
        "TypeScript",
        "Node.js API",
        "NLP Query Matching"
      ],
      githubUrl: "https://github.com/niraj987/Niraj-Portfolio-App",
      featured: true
    },
    {
      id: "customer-churn",
      title: "Customer Churn Prediction & Retention Analytics",
      category: "Machine Learning",
      date: "May '25",
      description: "Machine learning analytics pipeline to predict customer churn in telecommunications and banking, identifying churn drivers and optimizing retention strategies.",
      bullets: [
        "Engineered predictive machine learning pipelines comparing Random Forests, Gradient Boosting, and Logistic Regression with 86%+ precision.",
        "Conducted extensive Exploratory Data Analysis (EDA) on customer tenure, billing models, and usage metrics to pinpoint high-risk segments.",
        "Provided actionable recommendations that reduce projected churn and maximize customer lifetime value (LTV)."
      ],
      techStack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      githubUrl: "https://github.com/niraj987",
      image: "/customer churn.png",
      featured: false
    },
    {
      id: "crypto-analysis",
      title: "Cryptocurrency Market Volatility & Predictive Insights",
      category: "Data Science & Analytics",
      date: "Feb '25",
      description: "High-dimensional financial analytics framework studying cross-token price movements, liquidity patterns, and macroeconomic correlations across crypto markets.",
      bullets: [
        "Analyzed multi-year historical time series across Bitcoin, Ethereum, and major altcoins using rolling statistics and Sharpe ratio evaluations.",
        "Built automated data cleaning and anomaly detection pipelines in Python and Pandas handling volatile market anomalies.",
        "Created dynamic visual dashboards showing volume shifts, volatility clusters, and moving average cross-signals."
      ],
      techStack: ["Python", "Pandas", "Matplotlib", "Statistical Modeling", "Financial Analytics"],
      githubUrl: "https://github.com/niraj987",
      image: "/crypto analysis.jpg",
      featured: false
    },
    {
      id: "healthcare-analytics",
      title: "Healthcare Diagnostics & Clinical Risk Intelligence",
      category: "Data Science & Analytics",
      date: "Jan '25",
      description: "Epidemiological and diagnostic analysis identifying early biomarkers and health risk indicators to assist clinical decision-making.",
      bullets: [
        "Conducted statistical hypothesis testing and feature correlation to isolate critical clinical variables across patient records.",
        "Built visualization models illuminating health trends and patient risk clusters to support early clinical intervention.",
        "Standardized heterogeneous medical datasets with rigorous missing data imputation and outlier sanitation."
      ],
      techStack: ["Python", "Pandas", "Seaborn", "Statistics", "Hypothesis Testing"],
      githubUrl: "https://github.com/niraj987",
      image: "/healthcare analyis.png",
      featured: false
    }
  ] as Project[],

  education: [
    {
      institution: "Lovely Professional University (LPU)",
      location: "Punjab, India",
      degree: "Bachelor of Technology - Computer Science and Engineering",
      duration: "Since Aug '23",
      score: "CGPA: 7.4",
      highlights: [
        "Core focus on Artificial Intelligence, Machine Learning, Data Science, and Algorithmic Problem Solving.",
        "Active contributor to AI/ML research groups, coding communities, and open-source initiatives."
      ]
    },
    {
      institution: "Chattradhari High School",
      location: "Dalsinghsarai, Bihar",
      degree: "Senior Secondary (Intermediate)",
      duration: "Apr '19 - Mar '21",
      score: "82.6%",
      highlights: ["Rigorous foundation in Mathematics, Physics, and Analytical Sciences."]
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
        "Learned core data analytics techniques by collecting, cleaning, and processing datasets using Python, Excel, and MySQL to build a strong foundation in data handling and interpretation.",
        "Created interactive visual dashboards in Power BI and applied analytical methods to interpret trends, summarize insights, and support data-driven decision-making.",
        "Mastered: Power BI, MySQL, Excel, Python, Exploratory Data Analysis, Visualizations, and Executive Dashboards."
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
      description: "Mastered algorithmic paradigms including Dynamic Programming, Graph Theory, Trees, Recursion, Two-Pointers, and Binary Search with optimized space-time complexities.",
      type: "achievement",
      badge: "LeetCode 200+"
    },
    {
      title: "Community Outreach & Social Impact Volunteering",
      date: "Jun '24",
      description: "Played a key role in delivering healthcare access, nutritional supplies, and educational programs to underprivileged communities with Mother Teresa Sanstha.",
      type: "volunteering",
      badge: "Mother Teresa Sanstha"
    }
  ] as Achievement[],

  faqs: [
    {
      q: "What are your core technical strengths?",
      a: "My strengths lie in Agentic AI (LangGraph, LangChain, Gemini API, RAG), Machine Learning & Explainability (LightGBM, SHAP, Scikit-learn), Financial Risk Consulting (Basel III/IV, CCAR, ECL), and Data Analytics (Python, Pandas, SQL, Power BI)."
    },
    {
      q: "Are you available for hiring or internships?",
      a: "Yes! I am actively available for AI Engineer, ML Engineer, Data Scientist, Data Analyst, and Risk Consultant roles. You can contact me directly at kumarniraj11045@gmail.com or +91-9709678176."
    },
    {
      q: "Tell me about your Multi-Agent Credit Risk project.",
      a: "It's an enterprise-grade AI system using Python and LangGraph coordinating five specialized autonomous agents: borrower identity verification, fraud detection, credit underwriting, SHAP explainability, and CCAR regulatory stress testing."
    },
    {
      q: "What is your experience in Data Science and Risk Consulting?",
      a: "I specialize in quantitative risk assessment (credit risk, default probability, Basel III/IV frameworks), predictive modeling with SHAP explainability, and enterprise data analytics with Python, Pandas, MySQL, and Power BI."
    }
  ]
};
