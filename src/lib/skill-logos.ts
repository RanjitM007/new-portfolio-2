/** Logo URLs per skill — multiple fallbacks so icons load reliably */

export type SkillLogoConfig =
  | { type: "urls"; sources: readonly string[] }
  | {
      type: "lucide";
      icon: "brain" | "layers" | "chart" | "sparkles" | "workflow" | "database";
    };

const si = (slug: string, color?: string) =>
  color
    ? `https://cdn.simpleicons.org/${slug}/${color}`
    : `https://cdn.simpleicons.org/${slug}`;

const favicon = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

const devicon = (folder: string, file = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${folder}/${folder}-${file}.svg`;

export const SKILL_LOGO_MAP: Record<string, SkillLogoConfig> = {
  Python: {
    type: "urls",
    sources: [si("python", "FFD43B"), devicon("python")],
  },
  SQL: {
    type: "urls",
    sources: [si("postgresql", "4169E1"), devicon("postgresql")],
  },
  PySpark: {
    type: "urls",
    sources: [si("apachespark", "E25A1C"), devicon("apachespark")],
  },
  Bash: {
    type: "urls",
    sources: [si("gnubash", "4EAA25"), devicon("bash")],
  },

  "Azure Databricks": {
    type: "urls",
    sources: [si("databricks", "FF3621"), favicon("databricks.com")],
  },
  "Apache Spark": {
    type: "urls",
    sources: [si("apachespark", "E25A1C"), devicon("apachespark")],
  },
  "Azure Data Factory (ADF)": {
    type: "urls",
    sources: [
      favicon("azure.microsoft.com"),
      si("microsoftazure", "0078D4"),
      devicon("azure"),
      "https://learn.microsoft.com/favicon.ico",
    ],
  },
  "Azure Data Lake (ADLS Gen2)": {
    type: "urls",
    sources: [
      favicon("azure.microsoft.com"),
      si("microsoftazure", "0089D6"),
      devicon("azure"),
      favicon("microsoft.com"),
    ],
  },
  Alteryx: {
    type: "urls",
    sources: [favicon("alteryx.com"), si("alteryx", "1682C1")],
  },
  PostgreSQL: {
    type: "urls",
    sources: [si("postgresql", "4169E1"), devicon("postgresql")],
  },
  "Data Architecture": { type: "lucide", icon: "layers" },

  "Machine Learning": { type: "lucide", icon: "brain" },
  "Deep Learning": {
    type: "urls",
    sources: [si("pytorch", "EE4C2C"), devicon("pytorch")],
  },
  NLP: {
    type: "urls",
    sources: [si("huggingface", "FFD21E"), favicon("huggingface.co")],
  },
  LLMs: {
    type: "urls",
    sources: [si("openai", "412991"), favicon("openai.com")],
  },
  "Generative AI": { type: "lucide", icon: "sparkles" },
  TensorFlow: {
    type: "urls",
    sources: [si("tensorflow", "FF6F00"), devicon("tensorflow")],
  },
  PyTorch: {
    type: "urls",
    sources: [si("pytorch", "EE4C2C"), devicon("pytorch")],
  },
  "Scikit-learn": {
    type: "urls",
    sources: [si("scikitlearn", "F7931E"), favicon("scikit-learn.org")],
  },
  Pandas: {
    type: "urls",
    sources: [si("pandas", "150458"), devicon("pandas")],
  },
  NumPy: {
    type: "urls",
    sources: [si("numpy", "013243"), devicon("numpy")],
  },

  "Power BI": {
    type: "urls",
    sources: [
      si("powerbi", "F2C811"),
      favicon("app.powerbi.com"),
      favicon("powerbi.microsoft.com"),
      "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg",
    ],
  },
  Excel: {
    type: "urls",
    sources: [
      si("microsoftexcel", "217346"),
      favicon("microsoft.com"),
      devicon("microsoft"),
    ],
  },
  "Data Visualization": { type: "lucide", icon: "chart" },

  "Microsoft Azure": {
    type: "urls",
    sources: [
      si("microsoftazure", "0078D4"),
      devicon("azure"),
      favicon("azure.microsoft.com"),
    ],
  },
  AWS: {
    type: "urls",
    sources: [
      si("amazonaws", "FF9900"),
      devicon("amazonwebservices"),
      favicon("aws.amazon.com"),
    ],
  },
  "Google Cloud (GCP)": {
    type: "urls",
    sources: [
      si("googlecloud", "4285F4"),
      devicon("googlecloud"),
      favicon("cloud.google.com"),
    ],
  },
  Docker: {
    type: "urls",
    sources: [si("docker", "2496ED"), devicon("docker")],
  },
  Netlify: {
    type: "urls",
    sources: [si("netlify", "00C7B7"), favicon("netlify.com")],
  },
  Databricks: {
    type: "urls",
    sources: [si("databricks", "FF3621"), favicon("databricks.com")],
  },
  Git: {
    type: "urls",
    sources: [si("git", "F05032"), devicon("git")],
  },
  Bitbucket: {
    type: "urls",
    sources: [
      si("bitbucket", "0052CC"),
      devicon("bitbucket"),
      favicon("bitbucket.org"),
    ],
  },
  "CI/CD": {
    type: "urls",
    sources: [
      si("githubactions", "2088FF"),
      si("gitlab", "FC6D26"),
      favicon("github.com"),
    ],
  },
};

export function getSkillLogo(skill: string): SkillLogoConfig {
  if (SKILL_LOGO_MAP[skill]) return SKILL_LOGO_MAP[skill];

  const lower = skill.toLowerCase();
  if (lower.includes("azure") || lower.includes("adf") || lower.includes("adls")) {
    return SKILL_LOGO_MAP["Microsoft Azure"];
  }
  if (lower.includes("aws")) return SKILL_LOGO_MAP.AWS;
  if (lower.includes("gcp") || lower.includes("google cloud")) {
    return SKILL_LOGO_MAP["Google Cloud (GCP)"];
  }
  if (lower.includes("docker")) return SKILL_LOGO_MAP.Docker;
  if (lower.includes("netlify")) return SKILL_LOGO_MAP.Netlify;
  if (lower.includes("bitbucket")) return SKILL_LOGO_MAP.Bitbucket;
  if (lower.includes("power bi") || lower === "powerbi") {
    return SKILL_LOGO_MAP["Power BI"];
  }
  if (lower.includes("excel")) return SKILL_LOGO_MAP.Excel;
  if (lower.includes("sql") || lower.includes("postgres")) {
    return SKILL_LOGO_MAP.PostgreSQL;
  }
  if (lower.includes("spark")) return SKILL_LOGO_MAP["Apache Spark"];
  if (lower.includes("python")) return SKILL_LOGO_MAP.Python;

  return { type: "lucide", icon: "database" };
}

export function getSkillLogoSources(skill: string): readonly string[] {
  const config = getSkillLogo(skill);
  if (config.type === "urls") return config.sources;
  return [];
}

export function countUniqueSkills(
  categories: readonly { skills: readonly string[] }[]
): number {
  return new Set(categories.flatMap((c) => c.skills)).size;
}
