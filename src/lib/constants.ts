import { formatExperienceYearsLabel } from "./career";

export const SITE_CONFIG = {
  name: "Ranjit Maity",
  title: "Data Engineer | Data Scientist | GenAI & LLMs",
  tagline:
    "Azure Databricks · PySpark · ADF · ADLS — building cloud-native data platforms and GenAI solutions.",
  email: "ranjit.maity95@gmail.com",
  location: "Greater Bengaluru Area, India",
  mediumUsername: "ranjitmaity95",
  portfolioUrl: "https://ranjitm007.github.io/portfolio/",
  profileImage: "/images/me_1.png",
  aboutProfileImage: "/images/me_2.png",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ranjit-maity/",
    icon: "linkedin" as const,
  },
  {
    label: "GitHub",
    href: "https://github.com/RanjitM007",
    icon: "github" as const,
  },
  {
    label: "Portfolio",
    href: "https://ranjitm007.github.io/portfolio/",
    icon: "portfolio" as const,
  },
  {
    label: "Medium",
    href: "https://medium.com/@ranjitmaity95",
    icon: "medium" as const,
  },
  {
    label: "Email",
    href: `mailto:${SITE_CONFIG.email}`,
    icon: "email" as const,
  },
] as const;

export const TYPING_ROLES = [
  "Data Engineer",
  "Data Scientist",
  "GenAI Engineer",
  "Azure Databricks Specialist",
] as const;

export const HOME_STATS = [
  { value: "3", label: "End-to-End DE Projects (TCS)" },
  { value: formatExperienceYearsLabel(), label: "Years Experience" },
  { value: "21+", label: "PyPI Packages" },
] as const;

export const TECH_MARQUEE = [
  "Python",
  "Azure Databricks",
  "PySpark",
  "Azure Data Factory",
  "ADLS Gen2",
  "Alteryx",
  "PostgreSQL",
  "Power BI",
  "GenAI",
  "LLMs",
  "NLP",
  "TensorFlow",
  "PyTorch",
  "SQL",
  "Apache Spark",
  "AWS",
  "MLflow",
  "Deep Learning",
] as const;

export const ABOUT_STATS = [
  { value: formatExperienceYearsLabel(), label: "Years of Experience" },
  { value: "21+", label: "PyPI Packages Published" },
  { value: "2", label: "Industry Awards" },
  { value: "15+", label: "Articles Published" },
] as const;

export const ABOUT_BIO = [
  "I'm a Data Engineer and Data Scientist based in Bengaluru, with 4+ years of hands-on experience across Generative AI, Machine Learning, Deep Learning, NLP, and LLMs. I currently build enterprise data platforms at Bain & Company and previously delivered end-to-end solutions at Tata Consultancy Services and Indium Software.",
  "At Bain, I own architecture-level work on Azure Databricks, ADLS, Alteryx, PostgreSQL, APIs, and CI/CD for consulting analytics platforms. At TCS, I single-handedly owned three full-cycle data engineering projects; at Indium, I led Alteryx-to-Databricks migrations and LLM-driven analytics — earning Data Ninja and Rising Star awards.",
  "I hold a PG Diploma in Data Science & Machine Learning from DATATRAINED and a B.Com from Odisha. I'm open to full-time roles in data engineering, data science, and GenAI — and I share what I learn through Medium and 21+ open-source packages on PyPI.",
] as const;

export const FUN_FACTS = [
  "🏆 Data Ninja & Rising Star awards at Indium Software",
  "📦 21+ Python packages published on PyPI",
  "🤖 Passionate about GenAI, LLMs, and Databricks",
  "📚 Active on Medium — Spark, Databricks & ML",
  "🌐 Open to data engineering & ML roles",
  "📊 Believe every dataset tells a story — if you listen",
] as const;

export const FEATURED_PROJECTS = [
  {
    title: "Azure Databricks ETL Pipeline",
    description:
      "End-to-end big data pipeline on Azure Databricks with PySpark for ingestion, transformation, and analytics on ADLS Gen2.",
    tags: ["Databricks", "PySpark", "ADLS"],
    category: "Data Engineering",
  },
  {
    title: "Alteryx to Databricks Migration",
    description:
      "Migrated Alteryx workflows to Databricks for financial instruments — improving scalability and reducing manual processing.",
    tags: ["Alteryx", "Databricks", "PySpark"],
    category: "Data Engineering",
  },
  {
    title: "GenAI Analytics Integration",
    description:
      "Integrated LLM-driven analytics into existing data pipelines to enhance processing and insight generation.",
    tags: ["GenAI", "LLMs", "Python"],
    category: "Machine Learning",
  },
] as const;
