import { portfolioData } from "@/data/portfolioData";

export interface AgentAction {
  label: string;
  type: "scroll" | "filter-projects" | "download-cv" | "copy-email";
  target?: string;
}

export interface AgentResponse {
  reply: string;
  actions?: AgentAction[];
  highlightProjects?: string[];
}

export function processAgentQuery(query: string): AgentResponse {
  const q = query.trim().toLowerCase();

  // 1. Earnings Desk
  if (
    q.includes("earnings") ||
    q.includes("financial intelligence") ||
    q.includes("langgraph") ||
    q.includes("claim") ||
    q.includes("equity") ||
    q.includes("filing")
  ) {
    return {
      reply: `Earnings Desk — Multi-Agent Financial Intelligence Platform (Nov '26):

• Architecture: six specialised LangGraph agents covering financial data extraction, revenue analysis, risk assessment and business outlook generation.
• Verification: every claim in a generated report links back to the source statement it came from, so a reader can check it rather than trust it.
• Interface: natural-language Q&A, what-if simulations, claim tracing and persistent report management in a full-stack dashboard.
• Stack: Python, LangGraph, LangChain, React, Node.js, Express.js, SQLite, Vite, Tailwind CSS.
• Links: github.com/niraj987/earnings-desk · earningsdesk-two.vercel.app`,

      actions: [
        { label: "View Earnings Desk", type: "scroll", target: "#project-earnings-desk" }
      ],
      highlightProjects: ["earnings-desk"]
    };
  }

  // 2. Budget Buddy
  if (
    q.includes("budget buddy") ||
    q.includes("savings") ||
    q.includes("gemini") ||
    q.includes("plan-act-observe") ||
    q.includes("catch-up")
  ) {
    return {
      reply: `Budget Buddy — Autonomous Gemini AI Savings Agent (Aug '26):

• Autonomous savings agent: users set goals, log deposits, monitor progress and receive personalised catch-up plans.
• Tool chaining: a Plan-Act-Observe workflow lets the agent evaluate progress itself and generate an accelerated three-month recovery strategy when the user falls behind.
• Arithmetic: deadlines, expected progress, shortfalls, remaining balances and revised monthly targets over persistent transaction history.
• Stack: Python, Google Gemini API, Flask, JavaScript, HTML5, CSS3, JSON.
• Repository: github.com/niraj987/budget-buddy`,

      actions: [
        { label: "View Budget Buddy", type: "scroll", target: "#project-budget-buddy-gemini" }
      ],
      highlightProjects: ["budget-buddy-gemini"]
    };
  }

  // 3. Agentic AI & GenAI
  if (
    q.includes("agentic") ||
    q.includes("genai") ||
    q.includes("rag") ||
    q.includes("mcp") ||
    q.includes("llm") ||
    q.includes("langchain") ||
    q.includes("multi-agent") ||
    q.includes("agents")
  ) {
    return {
      reply: `Agentic AI & GenAI experience:

• Work: Earnings Desk (six coordinated LangGraph agents with claim-level verification) and Budget Buddy (Gemini agent with Plan-Act-Observe tool chaining).
• Techniques: multi-agent state graphs, tool contracts, retrieval-augmented generation, embedding models, prompt architecture.
• Frameworks: LangGraph, LangChain, LangSmith, LangFuse.
• Supporting: the portfolio guide agent on this site resolves questions against structured site data rather than free-form generation.`,

      actions: [
        { label: "View Skills Section", type: "scroll", target: "#skills" },
        { label: "View Agentic AI Projects", type: "filter-projects", target: "Agentic AI & Risk" }
      ],
      highlightProjects: ["earnings-desk", "budget-buddy-gemini"]
    };
  }

  // 4. Risk Management
  if (q.includes("risk") || q.includes("consultant") || q.includes("compliance")) {
    return {
      reply: `Risk Management & Analysis:

• Certification: Risk Management Specialization — Coursera (Mar '26).
• Applied practice: risk assessment as one of the six agent roles in Earnings Desk, plus fraud detection with imbalanced transaction data.
• Method: model evaluation with precision, recall and PR-AUC instead of accuracy, so the reported number reflects risk caught rather than volume classified.
• Analytics: statistical hypothesis testing and segment breakdowns in the A/B testing analysis.`,

      actions: [
        { label: "View Fraud Detection Project", type: "scroll", target: "#project-credit-card-fraud" },
        { label: "View Certifications", type: "scroll", target: "#certificates" }
      ],
      highlightProjects: ["credit-card-fraud", "earnings-desk"]
    };
  }

  // 5. Machine Learning
  if (
    q.includes("machine learning") ||
    q.includes("ml") ||
    q.includes("model") ||
    q.includes("fraud") ||
    q.includes("smote") ||
    q.includes("imbalance") ||
    q.includes("scikit")
  ) {
    return {
      reply: `Machine Learning experience:

• Core libraries: Scikit-learn, LightGBM, XGBoost, NumPy, Pandas, Polars.
• Imbalanced data: SMOTE resampling for fraud detection, where fraud is a fraction of a percent of transactions.
• Models used: Random Forest, Isolation Forest for anomaly detection, gradient boosting, logistic regression for baselines.
• Explainability: SHAP values to interpret feature importance and model decisions.
• Evaluation: precision, recall and PR-AUC chosen to match the decision, not default accuracy.`,

      actions: [
        { label: "View ML Projects", type: "filter-projects", target: "Machine Learning" }
      ],
      highlightProjects: ["credit-card-fraud"]
    };
  }

  // 6. Data Science & Analytics
  if (
    q.includes("data science") ||
    q.includes("data analyst") ||
    q.includes("analytics") ||
    q.includes("eda") ||
    q.includes("power bi") ||
    q.includes("sql") ||
    q.includes("excel") ||
    q.includes("pandas") ||
    q.includes("statistics") ||
    q.includes("ab test") ||
    q.includes("a/b")
  ) {
    return {
      reply: `Data Science & Analytics experience:

• Projects: crypto market volatility (rolling statistics, Sharpe ratios), e-commerce A/B testing (effect size with confidence intervals and segment breakdowns), healthcare risk analysis (imputation and hypothesis testing).
• Competencies: exploratory data analysis, statistics, hypothesis testing, data cleaning and imputation, visualisation, predictive analysis.
• Tools: Python, Pandas, Polars, SQL, Power BI, Excel, Jupyter Notebook.
• Training: LPU Data Analytics & Business Intelligence training (Jun–Jul '25) and The Complete Data Analyst Bootcamp — Udemy.`,

      actions: [
        { label: "View Skills", type: "scroll", target: "#skills" },
        { label: "View Analytics Projects", type: "filter-projects", target: "Data Science & Analytics" }
      ],
      highlightProjects: ["crypto-analysis", "ecommerce-ab-testing", "healthcare-analytics"]
    };
  }

  // 7. Education
  if (
    q.includes("education") ||
    q.includes("cgpa") ||
    q.includes("college") ||
    q.includes("university") ||
    q.includes("lpu") ||
    q.includes("school") ||
    q.includes("degree") ||
    q.includes("marks") ||
    q.includes("percentage")
  ) {
    return {
      reply: `Education:

• Lovely Professional University, Punjab — B.Tech Computer Science and Engineering, CGPA 7.4 (since Aug '23).
• Chattradhari High School, Dalsinghsarai, Bihar — Intermediate 82.6% (Apr '19 – Mar '21).
• Chattradhari High School, Dalsinghsarai, Bihar — Matriculate 80.8% (Apr '18 – Mar '19).
• Training: LPU Data Analytics & Business Intelligence (Jun–Jul '25) — Python, MySQL, Excel, Power BI and EDA.`,

      actions: [
        { label: "View Education Section", type: "scroll", target: "#education" }
      ]
    };
  }

  // 8. LeetCode & problem solving
  if (
    q.includes("leetcode") ||
    q.includes("dsa") ||
    q.includes("algorithm") ||
    q.includes("java") ||
    q.includes("problem solving")
  ) {
    return {
      reply: `Problem solving:

• 200+ Data Structures & Algorithms problems solved in Java on LeetCode (Aug '26).
• Topics: Dynamic Programming, Graph Theory, Trees, Recursion, Two-Pointers and Binary Search, with attention to time and space complexity.`,

      actions: [
        { label: "View Achievements", type: "scroll", target: "#achievements" }
      ]
    };
  }

  // 9. Certifications
  if (
    q.includes("certificate") ||
    q.includes("certification") ||
    q.includes("coursera") ||
    q.includes("udemy")
  ) {
    return {
      reply: `Certifications:

1. Risk Management Specialization — Coursera (Mar '26)
2. The Complete Data Analyst Bootcamp — Udemy (May '25)
3. Computer Communications — Coursera (Oct '24)
4. Introduction to Hardware and Operating Systems — Coursera (Sep '24)
5. The Bits and Bytes of Computer Networking — Coursera (Sep '24)
6. Excel Dashboard for Beginners — Simplilearn (Apr '24)
7. Learning Python for Data Analysis and Visualization Ver 1 — Udemy (Feb '24)`,

      actions: [
        { label: "View All Certificates", type: "scroll", target: "#certificates" }
      ]
    };
  }

  // 10. Volunteering
  if (
    q.includes("ngo") ||
    q.includes("volunteer") ||
    q.includes("social") ||
    q.includes("mother teresa")
  ) {
    return {
      reply: `Volunteering:

• Mother Teresa Sanstha (Jun '24): helped deliver healthcare access, nutritional supplies and educational programmes to underprivileged communities.`,

      actions: [
        { label: "View Achievements", type: "scroll", target: "#achievements" }
      ]
    };
  }

  // 11. Availability & contact
  if (
    q.includes("availability") ||
    q.includes("hire") ||
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("mobile") ||
    q.includes("reach") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    return {
      reply: `Contact & availability:

• Status: open to AI Engineer, ML Engineer, Data Scientist, Data Analyst and Risk Consultant roles.
• Email: kumarniraj11045@gmail.com
• Mobile: +91-9709678176
• LinkedIn: linkedin.com/in/kumarniraj04
• GitHub: github.com/niraj987
• Location: Punjab / Bihar, India`,

      actions: [
        { label: "Copy Email", type: "copy-email", target: "kumarniraj11045@gmail.com" },
        { label: "Download CV", type: "download-cv" },
        { label: "Go to Contact", type: "scroll", target: "#contact" }
      ]
    };
  }

  // 12. Skills matrix
  if (
    q.includes("skill") ||
    q.includes("language") ||
    q.includes("tech stack") ||
    q.includes("tools")
  ) {
    return {
      reply: `Technical & soft skills:

• Languages: Python, SQL, Java, JavaScript, HTML, CSS, C, C++.
• ML & AI: Scikit-learn, LightGBM, XGBoost, SMOTE, Isolation Forest, SHAP, RAG, embeddings, MCP.
• Frameworks: LangGraph, LangChain, Flask, FastAPI, Node.js, Express, React.
• Tools: Git & GitHub, Jupyter, Power BI, Excel, MySQL, SQLite, vector databases (Chroma, Pinecone, Weaviate), Vercel.
• Soft skills: written communication, structuring ambiguity, ownership and delivery discipline, collaboration, knowledge transfer, domain adaptability.`,

      actions: [
        { label: "View Skills Section", type: "scroll", target: "#skills" },
        { label: "Download CV", type: "download-cv" }
      ]
    };
  }

  // 13. Projects overview
  if (q.includes("project") || q.includes("work") || q.includes("portfolio")) {
    return {
      reply: `Projects:

1. Earnings Desk — six-agent LangGraph financial intelligence platform with claim-level verification.
   github.com/niraj987/earnings-desk
2. Budget Buddy — autonomous Gemini savings agent with Plan-Act-Observe recovery plans.
   github.com/niraj987/budget-buddy
3. Interactive 3D Portfolio Guide Agent — this site, grounded in its own data.
   github.com/niraj987/Niraj-Portfolio-App
4. HealthSphere AI — multi-disease clinical decision support (FastAPI + React 19).
   github.com/niraj987/healthsphere-ai
5. Credit Card Fraud Detection — SMOTE, Random Forest and Isolation Forest with honest evaluation.
   github.com/niraj987/Credit-card-fraud-Detection
6. Cryptocurrency volatility analysis, e-commerce A/B testing and healthcare analytics.`,

      actions: [
        { label: "View All Projects", type: "scroll", target: "#projects" }
      ],
      highlightProjects: ["earnings-desk", "budget-buddy-gemini"]
    };
  }

  // Fallback
  return {
    reply: `I answer from Niraj's verified CV and portfolio data only.

Things you can ask about:
• Earnings Desk and Budget Buddy
• Agentic AI, LangGraph and RAG work
• Fraud detection and machine learning pipelines
• Data science, SQL, Power BI and analytics projects
• Education, CGPA and analytics training
• 200+ LeetCode problems in Java
• Certifications and volunteering
• Availability and direct contact details`,

    actions: [
      { label: "View Projects", type: "scroll", target: "#projects" },
      { label: "View Skills", type: "scroll", target: "#skills" },
      { label: "Contact Niraj", type: "scroll", target: "#contact" }
    ]
  };
}
