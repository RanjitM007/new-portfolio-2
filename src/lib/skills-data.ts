export type SkillCategoryId =
  | "languages"
  | "engineering"
  | "science"
  | "analytics"
  | "cloud";

export const SKILL_CATEGORIES: readonly {
  id: SkillCategoryId;
  title: string;
  proficiency: number;
  skills: readonly string[];
}[] = [
  {
    id: "languages",
    title: "Languages & Scripting",
    proficiency: 92,
    skills: ["Python", "SQL", "PySpark", "Bash"],
  },
  {
    id: "engineering",
    title: "Data Engineering & Big Data",
    proficiency: 94,
    skills: [
      "Azure Databricks",
      "Apache Spark",
      "PySpark",
      "Azure Data Factory (ADF)",
      "Azure Data Lake (ADLS Gen2)",
      "Alteryx",
      "PostgreSQL",
      "Data Architecture",
    ],
  },
  {
    id: "science",
    title: "Data Science, ML & GenAI",
    proficiency: 90,
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "LLMs",
      "Generative AI",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    id: "analytics",
    title: "Analytics & BI",
    proficiency: 86,
    skills: ["Power BI", "SQL", "PostgreSQL", "Excel", "Data Visualization"],
  },
  {
    id: "cloud",
    title: "Cloud & Platforms",
    proficiency: 88,
    skills: [
      "Microsoft Azure",
      "AWS",
      "Google Cloud (GCP)",
      "Docker",
      "Netlify",
      "Databricks",
      "Git",
      "Bitbucket",
      "CI/CD",
    ],
  },
] as const;
