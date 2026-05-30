export interface ExperienceEntry {
  id: string;
  title: string;
  company: string;
  /** Primary domain for logo fetch */
  logoDomain: string;
  /** Extra logo URLs tried in order (most reliable first) */
  logoSources?: readonly string[];
  location: string;
  period: string;
  bullets: readonly string[];
  technologies: readonly string[];
}

export interface EducationEntry {
  degree: string;
  university: string;
  year: string;
}

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    id: "bain",
    title: "Data Engineer",
    company: "Bain & Company",
    logoDomain: "bain.com",
    logoSources: [
      "/logos/bain.svg",
      "/logos/bain-favicon.png",
      "https://www.bain.com/contentassets/0b88e3e10a7b4592809517c28b75847e/logo_red_bain.svg",
    ],
    location: "Gurugram, Haryana, India",
    period: "Dec 2025 – Present",
    bullets: [
      "Building and scaling enterprise data platforms on Azure Databricks with architecture-level ownership across lakehouse design, governance, and performance.",
      "Designing end-to-end pipelines across ADLS Gen2, Alteryx, PostgreSQL, and API-driven data integrations for consulting analytics workloads.",
      "Implementing CI/CD for Databricks assets, notebooks, and jobs to enable reliable, repeatable deployments across environments.",
      "Partnering with cross-functional teams to translate business requirements into scalable data platform solutions.",
    ],
    technologies: [
      "Azure Databricks",
      "ADLS Gen2",
      "Alteryx",
      "PostgreSQL",
      "REST APIs",
      "Data Platform",
      "CI/CD",
      "PySpark",
    ],
  },
  {
    id: "tcs",
    title: "Data Engineer",
    company: "Tata Consultancy Services",
    logoDomain: "tcs.com",
    logoSources: [
      "/logos/tcs.svg",
      "/logos/tcs.ico",
      "https://www.tcs.com/favicon.ico",
      "/logos/tcs.png",
    ],
    location: "Bhubaneswar, Odisha, India",
    period: "Sep 2024 – Dec 2025",
    bullets: [
      "Single-handedly designed, developed, and delivered 3 end-to-end data engineering projects — owning the complete lifecycle from requirement gathering to production deployment.",
      "Built scalable big data pipelines in Azure Databricks using PySpark for large-scale ingestion, transformation, and analytics.",
      "Developed and automated complex ETL workflows in Alteryx, reducing manual effort and improving delivery turnaround.",
      "Architected the data storage layer on Azure Data Lake Storage (ADLS Gen2) with optimized partitioning, governance, and performance tuning.",
      "Collaborated with business stakeholders and client teams to translate requirements into technical solutions with thorough data validation and QA.",
    ],
    technologies: [
      "Azure Databricks",
      "PySpark",
      "Alteryx",
      "ADLS Gen2",
      "ADF",
      "SQL",
    ],
  },
  {
    id: "indium",
    title: "Data Engineer",
    company: "Indium",
    logoDomain: "indium.tech",
    logoSources: [
      "/logos/indium.ico",
      "https://www.indium.tech/favicon.ico",
      "https://www.google.com/s2/favicons?domain=indium.tech&sz=128",
      "https://logo.clearbit.com/indium.tech",
    ],
    location: "Chennai, Tamil Nadu, India",
    period: "Oct 2021 – Sep 2024",
    bullets: [
      "Created data pipelines in Alteryx and managed a PostgreSQL data warehouse for client deliverables.",
      "Built big data pipelines in Azure Databricks through PySpark for scalable processing.",
      "Led migration of Alteryx workflows to Databricks code for upcoming financial instruments.",
      "Contributed to a GenAI initiative integrating LLM-driven analytics into existing data pipelines.",
      "Recognized with Data Ninja and Rising Star awards for technical excellence and consistent delivery.",
    ],
    technologies: [
      "Azure Databricks",
      "PySpark",
      "Alteryx",
      "PostgreSQL",
      "GenAI",
      "LLMs",
    ],
  },
  {
    id: "ineuron",
    title: "Data Scientist",
    company: "iNeuron.ai",
    logoDomain: "ineuron.ai",
    logoSources: [
      "https://www.google.com/s2/favicons?domain=ineuron.ai&sz=128",
      "https://logo.clearbit.com/ineuron.ai",
    ],
    location: "Bengaluru, Karnataka, India",
    period: "Aug 2021 – Oct 2021",
    bullets: [
      "Applied data science and machine learning techniques on structured and unstructured datasets.",
      "Supported model development, experimentation, and analytics workflows in a fast-paced learning environment.",
    ],
    technologies: ["Python", "Machine Learning", "Pandas", "SQL"],
  },
  {
    id: "fliprobo",
    title: "Data Scientist Intern",
    company: "Flip Robo Technologies",
    logoDomain: "fliprobo.com",
    logoSources: [
      "https://www.google.com/s2/favicons?domain=fliprobo.com&sz=128",
      "https://logo.clearbit.com/fliprobo.com",
    ],
    location: "Bengaluru East, Karnataka, India",
    period: "Dec 2020 – Jul 2021",
    bullets: [
      "Assisted in building ML models and data pipelines for robotics and automation use cases.",
      "Performed exploratory data analysis, feature engineering, and model evaluation.",
      "Collaborated with the data science team on NLP and predictive analytics tasks.",
    ],
    technologies: ["Python", "Scikit-learn", "NLP", "SQL"],
  },
  {
    id: "freelance-ai",
    title: "AI Research Scientist",
    company: "Freelancer",
    logoDomain: "freelancer.com",
    logoSources: [
      "https://www.google.com/s2/favicons?domain=freelancer.com&sz=128",
      "https://logo.clearbit.com/freelancer.com",
    ],
    location: "Remote",
    period: "Dec 2020 – Present",
    bullets: [
      "Research and develop ML, deep learning, and NLP systems for real-world applications.",
      "Explore generative models, neural networks, and emerging AI trends to drive innovation.",
      "Translate research findings into scalable solutions for product and business impact.",
    ],
    technologies: [
      "Deep Learning",
      "NLP",
      "Generative AI",
      "PyTorch",
      "TensorFlow",
    ],
  },
] as const;

export const EDUCATION: readonly EducationEntry[] = [
  {
    degree: "PG Diploma in Data Science and Machine Learning",
    university: "DATATRAINED (Neural Networks & Data Science)",
    year: "2020 – 2021",
  },
  {
    degree: "Bachelor of Commerce (B.Com)",
    university: "Brajabandhu Mahavidyalaya, Keonjhar, Odisha",
    year: "2015 – 2018",
  },
] as const;
