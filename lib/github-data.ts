import cacheData from "./github-contributions-cache.json";

export interface CalendarActivity {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface YearContributionInfo {
  year: number;
  label: string;
  total: number;
  dateRange: string;
  data: CalendarActivity[];
}

const rawCache = cacheData as Record<
  string,
  {
    year: number;
    label: string;
    total: number;
    dateRange: string;
    data: CalendarActivity[];
  }
>;

export const CURRENT_YEAR = new Date().getFullYear();
const FIRST_YEAR = 2022;

function emptyYear(year: number): YearContributionInfo {
  return { year, label: String(year), total: 0, dateRange: "", data: [] };
}

// Current year first, down to FIRST_YEAR. Years without cached data get an
// empty placeholder so the selector keeps working when the year rolls over;
// live data is fetched from /api/github/contributions on mount.
export const AVAILABLE_YEARS: YearContributionInfo[] = Array.from(
  { length: Math.max(1, CURRENT_YEAR - FIRST_YEAR + 1) },
  (_, i) => CURRENT_YEAR - i
).map((year) => rawCache[String(year)] || emptyYear(year));

export function getKaiumContributionData(): CalendarActivity[] {
  return rawCache[String(CURRENT_YEAR)]?.data || [];
}

export function getContributionByYear(year: number): YearContributionInfo {
  return rawCache[String(year)] || emptyYear(year);
}
