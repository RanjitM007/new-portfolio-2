import { SITE_CONFIG } from "./constants";

export const PYPI_PROFILE_URL = "https://pypi.org/user/Rmaity007/";

/** All packages on PyPI — used on Projects page later */
export const PYPI_PACKAGES = [
  "dbx-utils",
  "sparkxform",
  "ultimateEda",
  "perform-eda",
  "ran-eda",
  "filter-pyspark",
  "func-pyspark",
  "logdebug",
  "animatebar",
  "screeplot",
  "dynamic-rename",
  "addNum-Ranjit",
  "findr2",
  "strdtm",
  "string-dt",
  "string-dtm",
  "speakWin",
  "speechToTextPy",
  "TextToSpeechPy",
  "webcam-face-capture",
  "YtDuration",
] as const;

/** Highlighted on About page */
export const FEATURED_PYPI_PACKAGES = [
  "dbx-utils",
  "sparkxform",
  "ultimateEda",
  "perform-eda",
  "filter-pyspark",
  "logdebug",
] as const;

export interface PyPIPackageInfo {
  name: string;
  summary: string;
  version: string;
  url: string;
}

export async function fetchPyPIPackage(
  name: string
): Promise<PyPIPackageInfo> {
  try {
    const res = await fetch(`https://pypi.org/pypi/${name}/json`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error("Not found");
    const data = await res.json();
    return {
      name,
      summary: data.info?.summary || "Python utility package",
      version: data.info?.version || "",
      url: `https://pypi.org/project/${name}/`,
    };
  } catch {
    return {
      name,
      summary: "Open-source Python package",
      version: "",
      url: `https://pypi.org/project/${name}/`,
    };
  }
}

export async function fetchFeaturedPyPIPackages(
  limit = 6
): Promise<PyPIPackageInfo[]> {
  const names = FEATURED_PYPI_PACKAGES.slice(0, limit);
  return Promise.all(names.map(fetchPyPIPackage));
}

export async function fetchAllPyPIPackages(): Promise<PyPIPackageInfo[]> {
  return Promise.all(PYPI_PACKAGES.map(fetchPyPIPackage));
}
