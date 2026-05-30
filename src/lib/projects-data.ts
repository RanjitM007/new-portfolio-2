export const PROJECT_FILTERS = [
  "All",
  "Data Engineering",
  "Machine Learning",
  "Analytics",
  "BI",
  "Python Packages",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export type ProjectCategory =
  | "Data Engineering"
  | "Machine Learning"
  | "Analytics"
  | "BI"
  | "Python Packages";

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  tags: readonly string[];
  category: Exclude<ProjectCategory, "Python Packages">;
  githubUrl?: string;
  liveUrl?: string;
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "databricks-etl",
    title: "Azure Databricks ETL (TCS)",
    description:
      "Designed and delivered end-to-end data engineering on Azure Databricks with PySpark — ingestion, transformation, and analytics with ADLS Gen2 storage and governance.",
    tags: ["Databricks", "PySpark", "ADLS", "ADF"],
    category: "Data Engineering",
    githubUrl: "https://github.com/RanjitM007",
  },
  {
    id: "alteryx-automation",
    title: "Alteryx ETL Automation",
    description:
      "Built and automated complex Alteryx ETL workflows at TCS, significantly reducing manual processing and improving delivery turnaround for client deliverables.",
    tags: ["Alteryx", "ETL", "Azure"],
    category: "Data Engineering",
    githubUrl: "https://github.com/RanjitM007",
  },
  {
    id: "alteryx-databricks",
    title: "Alteryx → Databricks Migration",
    description:
      "Led migration of Alteryx workflows to Databricks PySpark for multiple financial instruments at Indium Software — improving scale and maintainability.",
    tags: ["Alteryx", "Databricks", "PySpark"],
    category: "Data Engineering",
    githubUrl: "https://github.com/RanjitM007",
  },
  {
    id: "genai-pipeline",
    title: "GenAI Pipeline Integration",
    description:
      "Contributed to a GenAI initiative at Indium integrating LLM-driven analytics into existing data pipelines for enhanced processing and insights.",
    tags: ["GenAI", "LLMs", "Python", "NLP"],
    category: "Machine Learning",
    githubUrl: "https://github.com/RanjitM007",
  },
  {
    id: "postgres-dw",
    title: "PostgreSQL Data Warehouse",
    description:
      "Managed PostgreSQL data warehouse and Alteryx pipelines at Indium — collaborating with clients on requirements, QA, and timely defect-free delivery.",
    tags: ["PostgreSQL", "Alteryx", "SQL"],
    category: "Analytics",
    githubUrl: "https://github.com/RanjitM007",
  },
  {
    id: "powerbi-reporting",
    title: "Power BI Analytics & Reporting",
    description:
      "Delivered business insights through Power BI and SQL across the data lifecycle — from transformation to executive-ready visualizations.",
    tags: ["Power BI", "SQL", "PostgreSQL"],
    category: "BI",
    githubUrl: "https://github.com/RanjitM007",
  },
] as const;
