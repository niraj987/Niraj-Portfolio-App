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

  // 1. Multi-Agent Credit Risk Suite / LangGraph / Financial Intelligence
  if (
    q.includes("credit risk") ||
    q.includes("financial intelligence") ||
    q.includes("langgraph") ||
    q.includes("shap") ||
    q.includes("lightgbm") ||
    q.includes("ccar") ||
    q.includes("basel") ||
    q.includes("fraud") ||
    q.includes("underwriting")
  ) {
    return {
      reply: `Multi-Agent Credit Risk & Financial Intelligence Suite (Oct '26) [Verified CV Project]:

• System Architecture: Architected an AI-powered credit risk assessment system using Python and LangGraph, coordinating five specialized agents to automate borrower verification, fraud detection, and loan evaluation.
• Predictive Modeling: Developed LightGBM-based predictive models with SHAP explainability to estimate default probability, calculate expected credit loss (ECL), and identify key credit risk factors.
• Regulatory Compliance: Integrated RAG-based regulatory analysis, fairness auditing, and CCAR stress testing to detect lending bias, assess financial risks, and generate transparent credit recommendations.
• Tech Stack: Python, LangGraph, LangChain, LightGBM, SHAP, RAG, Vector Database, Pandas, NumPy, Scikit-learn, Basel III/IV, CCAR.`,
      actions: [
        { label: "View Credit Risk Project", type: "scroll", target: "#project-credit-risk-suite" }
      ],
      highlightProjects: ["credit-risk-suite"]
    };
  }

  // 2. Budget Buddy / Gemini AI Savings Agent
  if (
    q.includes("budget buddy") ||
    q.includes("savings") ||
    q.includes("gemini") ||
    q.includes("plan-act-observe") ||
    q.includes("catch-up")
  ) {
    return {
      reply: `Budget Buddy – Gemini AI Savings Agent (Aug '26) [Verified CV Project]:

• Autonomous Savings Agent: Engineered an autonomous AI-powered financial savings agent using Google Gemini API, enabling users to set goals, log deposits, monitor progress, and receive personalized catch-up plans.
• Autonomous Tool Chaining: Orchestrated a Plan-Act-Observe workflow with autonomous tool chaining, allowing the agent to automatically evaluate savings progress and generate accelerated 3-month recovery strategies when users fall behind schedule.
• Intelligent Calculation: Automated intelligent savings calculations by tracking deadlines, expected progress, shortfalls, remaining balances, and revised monthly saving targets through persistent transaction history.
• Tech Stack: Python, Google Gemini API, Flask, JavaScript, HTML5, CSS3, JSON, python-dotenv.`,
      actions: [
        { label: "View Budget Buddy", type: "scroll", target: "#project-budget-buddy-gemini" }
      ],
      highlightProjects: ["budget-buddy-gemini"]
    };
  }

  // 3. Agentic AI & GenAI Technologies
  if (
    q.includes("agentic") ||
    q.includes("ai") ||
    q.includes("genai") ||
    q.includes("rag") ||
    q.includes("mcp") ||
    q.includes("llm") ||
    q.includes("langchain") ||
    q.includes("langsmith")
  ) {
    return {
      reply: `AI & GenAI Technologies [Verified from CV]:

• Technologies: LLMs, Machine Learning, Generative AI, Retrieval-Augmented Generation (RAG), Agentic AI, Model Context Protocol (MCP), AI Agents.
• Frameworks: LangGraph, LangChain, LangSmith, Flask.
• Specialized Architectures: Multi-agent coordination with 5 autonomous agents in LangGraph, Plan-Act-Observe workflows with Gemini API, and vector database embeddings for regulatory compliance.
• Tools & Platforms: Antigravity, Claude, Jupyter Notebook, GitHub, VS Code, Kaggle.`,
      actions: [
        { label: "View Skills Section", type: "scroll", target: "#skills" },
        { label: "View Agentic AI Projects", type: "filter-projects", target: "Agentic AI & Risk" }
      ],
      highlightProjects: ["credit-risk-suite", "budget-buddy-gemini"]
    };
  }

  // 4. Risk Consulting & Risk Management
  if (
    q.includes("risk") ||
    q.includes("consultant") ||
    q.includes("stress test") ||
    q.includes("compliance")
  ) {
    return {
      reply: `Risk Management & Consulting [Verified from CV]:

• Certification: Risk Management Specialization – Coursera (Mar '26).
• Practical Implementation: Basel III/IV capital adequacy guidelines, Comprehensive Capital Analysis and Review (CCAR) stress testing, and Expected Credit Loss (ECL) calculation in the Multi-Agent Credit Risk Suite.
• Methodologies: Bias auditing and fairness testing using RAG, default probability estimation, and SHAP explainable factor attribution.`,
      actions: [
        { label: "View Risk Project", type: "scroll", target: "#project-credit-risk-suite" },
        { label: "View Certifications", type: "scroll", target: "#certificates" }
      ],
      highlightProjects: ["credit-risk-suite"]
    };
  }

  // 5. Machine Learning & ML Engineer
  if (
    q.includes("ml") ||
    q.includes("machine learning") ||
    q.includes("model") ||
    q.includes("lightgbm") ||
    q.includes("scikit") ||
    q.includes("churn")
  ) {
    return {
      reply: `Machine Learning Expertise [Verified from CV]:

• Core Frameworks & Libraries: Scikit-learn, LightGBM, NumPy, Pandas, Polars.
• Mathematical Explainability: SHAP (SHapley Additive exPlanations) values to interpret feature importance and model decisions.
• Applications: Default probability estimation, Credit risk scoring, and Customer Churn Prediction (86%+ precision using ensemble methods).`,
      actions: [
        { label: "View ML Projects", type: "filter-projects", target: "Machine Learning" }
      ],
      highlightProjects: ["credit-risk-suite", "customer-churn"]
    };
  }

  // 6. Data Science, Data Analyst & Analytics
  if (
    q.includes("data science") ||
    q.includes("data analyst") ||
    q.includes("data") ||
    q.includes("eda") ||
    q.includes("power bi") ||
    q.includes("sql") ||
    q.includes("excel") ||
    q.includes("pandas") ||
    q.includes("statistics")
  ) {
    return {
      reply: `Data Science & Data Analytics [Verified from CV]:

• Analytical Competencies: Data Visualization, Exploratory Data Analysis (EDA), Statistics, Hypothesis testing, Data Analysis, Predictive analysis, Risk Management.
• Programming & Libraries: Python, Pandas, Polars, Scikit-learn, NumPy, SQL.
• Tools & Dashboards: Power BI, Excel, MySQL Workbench, Jupyter Notebook, Kaggle.
• Academic Training: Lovely Professional University Data Analytics Training (Jun '25 - Jul '25) focused on collecting, cleaning, and processing datasets using Python, Excel, and MySQL, with interactive Power BI dashboards.
• Certification: The Complete Data Analyst Bootcamp – Udemy (May '25).`,
      actions: [
        { label: "View Skills", type: "scroll", target: "#skills" },
        { label: "View Training", type: "scroll", target: "#education" }
      ],
      highlightProjects: ["customer-churn", "crypto-analysis", "healthcare-analytics"]
    };
  }

  // 7. Education & CGPA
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
      reply: `Education Qualifications [Verified from CV]:

• Lovely Professional University, Punjab, India:
  Bachelor of Technology in Computer Science and Engineering
  Current CGPA: 7.4 (Since Aug '23)
• Chattradhari High School, Dalsinghsarai, Bihar:
  Intermediate (Senior Secondary): 82.6% (Apr '19 - Mar '21)
• Chattradhari High School, Dalsinghsarai, Bihar:
  Matriculate (Secondary): 80.8% (Apr '18 - Mar '19)
• Academic Training:
  Lovely Professional University Data Analytics Training (Jun '25 - Jul '25): Python, MySQL, Excel, Power BI dashboards, and EDA.`,
      actions: [
        { label: "View Education Section", type: "scroll", target: "#education" }
      ]
    };
  }

  // 8. LeetCode & Problem Solving
  if (
    q.includes("leetcode") ||
    q.includes("dsa") ||
    q.includes("algorithm") ||
    q.includes("java") ||
    q.includes("problem solving")
  ) {
    return {
      reply: `Achievements & Problem Solving [Verified from CV]:

• Solved 200+ DSA Problems in Java on LeetCode (Aug '26).
• Core Competencies: Data Structures & Algorithms, Dynamic Programming, Graph Theory, Trees, Recursion, Two-Pointers, and Binary Search with optimized time and space complexities.`,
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
      reply: `Verified Certifications [Direct from CV]:

1. Risk Management Specialization – Coursera (Mar '26)
2. The Complete Data Analyst Bootcamp – Udemy (May '25)
3. Computer Communications – Coursera (Oct '24)
4. Introduction to Hardware and Operating Systems – Coursera (Sep '24)
5. The Bits and Bytes of Computer Networking – Coursera (Sep '24)
6. Excel Dashboard for Beginners – Simplilearn (Apr '24)
7. Learning Python for Data Analysis and Visualization Ver 1 – Udemy (Feb '24)`,
      actions: [
        { label: "View All Certificates", type: "scroll", target: "#certificates" }
      ]
    };
  }

  // 10. Volunteering & Social Work
  if (
    q.includes("ngo") ||
    q.includes("volunteer") ||
    q.includes("social") ||
    q.includes("mother teresa")
  ) {
    return {
      reply: `Volunteering & Community Impact [Verified from CV]:

• Mother Teresa Sanstha NGO Participation (Jun '24): Played a key role in delivering healthcare, food, education, and other outreach programs to underserved communities.`,
      actions: [
        { label: "View Achievements", type: "scroll", target: "#achievements" }
      ]
    };
  }

  // 11. Availability & Contact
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
      reply: `Contact & Availability [Verified from CV]:

• Status: Actively available for AI Engineer, ML Engineer, Data Scientist, Data Analyst, and Risk Consultant roles.
• Email: kumarniraj11045@gmail.com
• Mobile: +91-9709678176
• LinkedIn: https://www.linkedin.com/in/kumarniraj04/
• GitHub: https://github.com/niraj987
• Location: Punjab / Bihar, India`,
      actions: [
        { label: "Copy Email", type: "copy-email", target: "kumarniraj11045@gmail.com" },
        { label: "Download CV", type: "download-cv" },
        { label: "Go to Contact", type: "scroll", target: "#contact" }
      ]
    };
  }

  // 12. Complete Skills Matrix
  if (
    q.includes("skill") ||
    q.includes("language") ||
    q.includes("tech stack") ||
    q.includes("tools")
  ) {
    return {
      reply: `Verified Technical & Soft Skills [Direct from CV]:

• Languages: Python, Pandas, Polars, Scikit-learn, NumPy, HTML, CSS, JavaScript (Basic), SQL, C, C++, Java.
• Frameworks: Flask, LangChain, LangGraph, LangSmith.
• Tools/Platforms: Jupyter notebook, GitHub, VS Code, Power BI, Excel, MySQL Workbench, Kaggle, Antigravity, Claude.
• AI & GenAI: LLMs, Machine Learning, Generative AI, Retrieval-Augmented Generation (RAG), Agentic AI, Model Context Protocol (MCP), AI Agents.
• Core Competencies: Data Visualization, EDA, Statistics, Hypothesis testing, Data Analysis, Predictive analysis, Risk Management.
• Soft Skills: Time Management, Adaptability, Problem-Solving, Leadership, Communication, Collaboration.`,
      actions: [
        { label: "View Skills Section", type: "scroll", target: "#skills" },
        { label: "Download CV", type: "download-cv" }
      ]
    };
  }

  // 13. Projects Overview
  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("portfolio")
  ) {
    return {
      reply: `Verified Projects [Direct from CV]:

1. Multi-Agent Credit Risk & Financial Intelligence Suite (Oct '26)
   Python, LangGraph, LangChain, LightGBM, SHAP, RAG, Basel III/IV, CCAR. 5 specialized agents for borrower verification, fraud detection, and credit scoring.
2. Budget Buddy – Gemini AI Savings Agent (Aug '26)
   Python, Google Gemini API, Flask, Plan-Act-Observe tool chaining, automated 3-month recovery plans.
3. Customer Churn Prediction & Retention Analytics (May '25)
   Python, Scikit-learn, XGBoost, Pandas, EDA (86%+ precision).
4. Cryptocurrency Market Volatility & Predictive Insights (Feb '25)
   Python, Pandas, Time Series, Statistical Modeling.
5. Healthcare Diagnostics & Clinical Risk Intelligence (Jan '25)
   Python, Pandas, Seaborn, Statistical Hypothesis Testing.`,
      actions: [
        { label: "View All Projects", type: "scroll", target: "#projects" }
      ],
      highlightProjects: ["credit-risk-suite", "budget-buddy-gemini"]
    };
  }

  // Strict Anti-Hallucination Fallback: If not in verified CV, politely decline
  return {
    reply: `I can only answer questions based strictly on Niraj Kumar's verified CV and portfolio credentials.

Verified topics you can ask about:
• Multi-Agent Credit Risk & Financial Intelligence Suite
• Budget Buddy – Gemini AI Savings Agent
• Academic Credentials & 7.4 CGPA at Lovely Professional University
• Machine Learning, LightGBM & SHAP Explainability
• Risk Management (Basel III/IV, CCAR)
• Data Science, EDA, SQL & Power BI Dashboards
• 200+ LeetCode DSA in Java
• Verified Certifications (Coursera, Udemy, Simplilearn)
• Availability & Direct Contact Details`,
    actions: [
      { label: "View CV Projects", type: "scroll", target: "#projects" },
      { label: "View Verified Skills", type: "scroll", target: "#skills" },
      { label: "Contact Niraj", type: "scroll", target: "#contact" }
    ]
  };
}
