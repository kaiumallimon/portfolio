"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { BlurHeading } from "./blur-heading";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";
import { GitHubStats } from "@/lib/github";
import { Flame } from "lucide-react";
import { RiGithubLine, } from "@remixicon/react";
import { ActivityCalendar } from "react-activity-calendar";
import {
  AVAILABLE_YEARS,
  CURRENT_YEAR,
  getContributionByYear,
  YearContributionInfo,
} from "@/lib/github-data";
import { Select, SelectItem } from "@/components/base/select/select";
import { ContributionRain } from "./contribution-rain";
import { THEME_CHANGE_EVENT } from "@/components/application/theme/theme-toggle";


function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);
  return (
    <span ref={ref}>
      {(reduce ? value : display).toLocaleString()}
      {suffix}
    </span>
  );
}

export function MonochromeGitHubTelemetry({
  username = "kaiumallimon",
}: {
  stats?: GitHubStats | null;
  username?: string;
}) {
  // Running year first (Jan 01 to today), then previous years
  const [selectedYear, setSelectedYear] = useState<number>(CURRENT_YEAR);
  const [targetYear, setTargetYear] = useState<number>(CURRENT_YEAR);
  const [isRainLoading, setIsRainLoading] = useState<boolean>(false);
    const [isDark, setIsDark] = useState<boolean>(true);

  // Map of contribution data by year (starts with pre-cached real data)
  const [yearsData, setYearsData] = useState<Record<number, YearContributionInfo>>(() => {
    const map: Record<number, YearContributionInfo> = {};
    AVAILABLE_YEARS.forEach((item) => {
      map[item.year] = item;
    });
    return map;
  });

  // Sync theme
  useEffect(() => {
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    updateTheme();
    window.addEventListener(THEME_CHANGE_EVENT, updateTheme);
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, updateTheme);
      observer.disconnect();
    };
  }, []);

  // Fetch live running-year data on mount
  useEffect(() => {
    let active = true;
    fetch(`/api/github/contributions?year=${CURRENT_YEAR}&username=${username}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((live) => {
        if (active && live && live.total !== undefined) {
          setYearsData((prev) => ({
            ...prev,
            [CURRENT_YEAR]: live,
          }));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [username]);

  const currentData: YearContributionInfo = useMemo(() => {
    return yearsData[selectedYear] || getContributionByYear(selectedYear);
  }, [yearsData, selectedYear]);

  const targetData: YearContributionInfo = useMemo(() => {
    return yearsData[targetYear] || getContributionByYear(targetYear);
  }, [yearsData, targetYear]);

  // Year selection change handler
  const handleYearChange = useCallback(
    (newYear: number) => {
      if (!AVAILABLE_YEARS.some((item) => item.year === newYear)) return;
      if (newYear === selectedYear && !isRainLoading) return;
      setTargetYear(newYear);
      setIsRainLoading(true);
      
      // Fetch live data for selected year filter in the background
      fetch(`/api/github/contributions?year=${newYear}&username=${username}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((live) => {
          if (live && live.total !== undefined) {
            setYearsData((prev) => ({
              ...prev,
              [newYear]: live,
            }));
          }
        })
        .catch(() => {});
    },
    [selectedYear, isRainLoading, username]
  );

  // Rain loading completion
  const handleRainComplete = useCallback(() => {
    setSelectedYear(targetYear);
    setIsRainLoading(false);
      }, [targetYear]);

  const activeData = isRainLoading ? targetData : currentData;
  const activeYear = isRainLoading ? targetYear : selectedYear;

  // Calculate streak dynamically from the active year's data
  const streakData = useMemo(() => {
    const days = activeData.data || [];
    let longestStreak = 0;
    let tempStreak = 0;

    for (let i = 0; i < days.length; i++) {
      if (days[i].count > 0) {
        tempStreak++;
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
      } else {
        tempStreak = 0;
      }
    }

    const active = days.filter((d) => d.count > 0);
    const best = active.reduce(
      (top, d) => (d.count > top.count ? d : top),
      { date: "", count: 0 }
    );
    const weekdayTotals = new Array(7).fill(0);
    const monthTotals = new Array(12).fill(0);
    for (const d of active) {
      const date = new Date(`${d.date}T00:00:00`);
      weekdayTotals[date.getDay()] += d.count;
      monthTotals[date.getMonth()] += d.count;
    }
    const busiestWeekday = weekdayTotals.indexOf(Math.max(...weekdayTotals));
    const busiestMonth = monthTotals.indexOf(Math.max(...monthTotals));
    return {
      longestStreak,
      activeDays: active.length,
      bestDay: best,
      busiestWeekday,
      busiestMonth,
      avgPerActiveDay: active.length
        ? Math.round((activeData.total / active.length) * 10) / 10
        : 0,
    };
  }, [activeData.data, activeData.total]);

  const [peakHour, setPeakHour] = useState<number | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`/api/github/activity?username=${username}&year=${activeYear}`)
      .then((r) => r.json())
      .then((j) => {
        if (!cancelled) setPeakHour(typeof j.peakHour === "number" ? j.peakHour : null);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [username, activeYear]);

  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="github">
      <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
        <span className="size-1.5 rounded-full bg-[#f97316]" aria-hidden="true" />
        GitHub
      </p>
      <BlurHeading main="Consistency, made" accent="visible." className="font-bricolage mt-5 max-w-3xl text-balance text-[clamp(1.9rem,8vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-zinc-100 sm:text-5xl" />
      <p className="mt-4 max-w-2xl text-base leading-7 text-white/60">
        A living record of building, shipping, and showing up for the work.
      </p>
      {/* Calendar Area */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }}
        className="mt-10 border-y border-white/10 py-6 sm:mt-12 sm:py-8"
      >
        {/* Calendar Summary & Year Select Line */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 font-mono text-sm text-white/55">
          <div className="flex flex-wrap items-center gap-2">
            <div>
              <span className="text-base font-semibold text-white tabular-nums">
                {activeData.total.toLocaleString()} contributions
              </span>{" "}
              in {activeYear}
            </div>
            <span className="hidden text-xs text-white/40 sm:inline">
              ({activeData.dateRange})
            </span>
          </div>

          <div className="flex items-center gap-2">

            {/* BoardUI Select */}
            <Select
              aria-label="Select Contribution Year"
              selectedKey={String(activeYear)}
              onSelectionChange={(key) => { if (key !== null) handleYearChange(Number(key)); }}
              size="sm"
              triggerClassName="min-w-[80px]"
            >
              {AVAILABLE_YEARS.map((y) => (
                <SelectItem
                  key={y.year}
                  id={String(y.year)}
                  textValue={y.label}
                >
                  <span className="font-mono">{y.label}</span>
                </SelectItem>
              ))}
            </Select>
          </div>
        </div>

        {/* Matrix Area: Rain loader OR Activity Calendar */}
        <div className="flex items-center justify-center">
          {isRainLoading ? (
            <ContributionRain
              data={targetData.data}
              durationMs={1600}
              onComplete={handleRainComplete}
            />
          
          ) : (
            <div
              data-lenis-prevent
              className="flex w-full justify-start overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-1 font-mono text-white/45 lg:justify-center [&_svg]:h-[142px] [&_svg]:w-auto [&_svg]:max-w-none [&_.react-activity-calendar__footer]:hidden [&_footer]:hidden [&_.react-activity-calendar__count]:hidden [&_footer>div:first-child:not(:last-child)]:hidden"
            >
              <ActivityCalendar
                data={currentData.data}
                blockSize={13}
                blockMargin={3}
                fontSize={12}
                blockRadius={4}
                showTotalCount={false}
                showColorLegend={false}
                showWeekdayLabels={["mon", "wed", "fri"]}
                colorScheme={isDark ? "dark" : "light"}
                theme={{
                  light: ["#f5f5f4", "#fed7aa", "#fdba74", "#fb923c", "#ea580c"],
                  dark: ["#1c1917", "#431407", "#9a3412", "#f97316", "#fdba74"],
                }}
              />
            </div>
          )}
        </div>
        {!isRainLoading ? (
          <div className="mt-2 flex items-center justify-end gap-1.5 font-mono text-xs text-white/45">
            <span className="mr-1">Less</span>
            {["#1c1917", "#431407", "#9a3412", "#f97316", "#fdba74"].map((c) => (
              <span key={c} className="size-[13px] rounded-[3px]" style={{ backgroundColor: c }} />
            ))}
            <span className="ml-1">More</span>
          </div>
        ) : null}

        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/10 pt-6 sm:mt-8 sm:gap-x-6 sm:gap-y-8 sm:pt-8 sm:grid-cols-3 lg:grid-cols-6">
          {[
            {
              label: "Active days",
              value: <CountUp value={streakData.activeDays} />,
              note: `in ${activeYear}`,
            },
            {
              label: "Best day",
              value: <CountUp value={streakData.bestDay.count} />,
              note: streakData.bestDay.date
                ? new Date(`${streakData.bestDay.date}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
                : "",
            },
            {
              label: "Longest streak",
              value: <CountUp value={streakData.longestStreak} suffix=" days" />,
              note: "without a break",
            },
            {
              label: "Most active day",
              value: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][streakData.busiestWeekday],
              note: "by contributions",
            },
            {
              label: "Busiest month",
              value: ["January","February","March","April","May","June","July","August","September","October","November","December"][streakData.busiestMonth],
              note: `${streakData.avgPerActiveDay} per active day`,
            },
            {
              label: "Peak hour",
              value:
                peakHour === null
                  ? "—"
                  : new Date(2000, 0, 1, peakHour).toLocaleTimeString("en-US", {
                      hour: "numeric",
                    }),
              note: "most commits (UTC+6)",
            },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f97316]">
                {stat.label}
              </dt>
              <dd className="font-bricolage mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums">
                {stat.value}
              </dd>
              <dd className="mt-1 text-sm text-white/45">{stat.note}</dd>
            </div>
          ))}
        </dl>

        {/* Telemetry metrics bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-sm text-white/55">
          <div className="flex items-center gap-2">
            <span
              className="flex items-center gap-1.5"
              title={`Longest streak in ${activeYear}`}
            >
              <Flame className="size-4 text-[#f97316]" />
              <span className="font-semibold text-white tabular-nums">
                {streakData.longestStreak}
              </span>
              <span>day streak</span>
            </span>
          </div>

          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/55 transition-colors hover:text-[#fdba74]"
          >
            <RiGithubLine className="w-3.5 h-3.5" />
            <span>@{username}</span>
          </a>
        </div>
      </motion.div>

    </section>
  );
}
