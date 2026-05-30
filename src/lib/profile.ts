import { formatExperienceYearsDetailed } from "./career";

/** Certifications & awards from LinkedIn profile */

export const CERTIFICATIONS = [
  "Introduction to Amazon EC2",
  "Data Science with Python",
  "Deep Learning Essentials",
  "Python 101 for Data Science",
  "Six Sigma White Belt",
  "Databricks",
] as const;

export const AWARDS = [
  "Data Ninja Award — Indium Software",
  "Rising Star Award — Indium Software",
] as const;

export const LANGUAGES = [
  "Hindi (Native)",
  "English (Professional)",
  "Kannada (Professional)",
] as const;

export const RESUME_SUMMARY =
  "Data Engineer and Data Scientist with " +
  formatExperienceYearsDetailed() +
  " of full-time experience (since 18 Oct 2021, internship excluded), specializing in Generative AI, Machine Learning, Deep Learning, NLP, LLMs, Azure Databricks, Big Data, and PySpark. Currently Data Engineer at Bain & Company (Dec 2025–Present), building enterprise data platforms on Azure Databricks, ADLS, Alteryx, PostgreSQL, APIs, and CI/CD. Previously at Tata Consultancy Services and Indium Software, with 21+ open-source Python packages on PyPI.";
