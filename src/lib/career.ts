/** Full-time career start — Indium Software, 18 Oct 2021 (internship excluded) */
export const FULL_TIME_CAREER_START = new Date(2021, 9, 18);

export function getFullTimeExperienceYears(now = new Date()): number {
  const ms = now.getTime() - FULL_TIME_CAREER_START.getTime();
  if (ms < 0) return 0;
  return ms / (365.25 * 24 * 60 * 60 * 1000);
}

/** Display label for stats, e.g. "4+" */
export function formatExperienceYearsLabel(now = new Date()): string {
  const years = getFullTimeExperienceYears(now);
  const whole = Math.floor(years);
  if (whole < 1) return "<1";
  return `${whole}+`;
}

/** Longer label for tooltips / resume, e.g. "4 yrs 7 mos" */
export function formatExperienceYearsDetailed(now = new Date()): string {
  const totalMonths = Math.floor(getFullTimeExperienceYears(now) * 12);
  const yrs = Math.floor(totalMonths / 12);
  const mos = totalMonths % 12;
  if (yrs === 0) return `${mos} mos`;
  if (mos === 0) return `${yrs} yrs`;
  return `${yrs} yrs ${mos} mos`;
}

export const CAREER_START_LABEL = "Since 18 Oct 2021";
