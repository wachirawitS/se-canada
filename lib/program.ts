const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Rough "which week am I in" indicator based on calendar days elapsed since
 * the program start date. Intentionally simple (no full timezone-aware
 * date math) since it only drives a "continue here" shortcut, not any
 * stored data.
 */
export function getCurrentWeekNumber(programStartDate: string | null, now: Date = new Date()): number | null {
  if (!programStartDate) return null;

  const start = new Date(`${programStartDate}T00:00:00`);
  const diffMs = now.getTime() - start.getTime();
  if (diffMs < 0) return 1;

  const week = Math.floor(diffMs / WEEK_MS) + 1;
  return Math.min(52, Math.max(1, week));
}
