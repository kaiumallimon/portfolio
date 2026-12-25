import { NextRequest, NextResponse } from "next/server";
import { isValidGitHubUsername } from "@/lib/github-username";

// Peak committing hour for a year, from commit author timestamps (Asia/Dhaka).
// Uses the fine-grained token from the environment; never exposed to the client.
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username =
    searchParams.get("username") || process.env.GITHUB_USERNAME || "kaiumallimon";
  if (!isValidGitHubUsername(username)) {
    return NextResponse.json({ error: "Invalid username" }, { status: 400 });
  }
  const currentYear = new Date().getFullYear();
  const parsed = Number.parseInt(searchParams.get("year") || "", 10);
  const year =
    Number.isInteger(parsed) && parsed >= 2008 && parsed <= currentYear
      ? parsed
      : currentYear;
  const token =
    process.env.GITHUB_FINE_GRAINED_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json({ peakHour: null }, { status: 200 });
  }
  const hours = new Array(24).fill(0);
  let sampled = 0;
  try {
    for (let page = 1; page <= 10; page++) {
      const q = encodeURIComponent(
        `author:${username} author-date:${year}-01-01..${year}-12-31`
      );
      const res = await fetch(
        `https://api.github.com/search/commits?q=${q}&per_page=100&page=${page}&sort=author-date&order=desc`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json",
          },
          next: { revalidate: 3600 },
        }
      );
      if (!res.ok) break;
      const json = (await res.json()) as {
        items?: { commit?: { author?: { date?: string } } }[];
      };
      const items = json.items || [];
      if (!items.length) break;
      for (const item of items) {
        const date = item.commit?.author?.date;
        if (!date) continue;
        const hour = Number(
          new Intl.DateTimeFormat("en-GB", {
            hour: "numeric",
            hour12: false,
            timeZone: "Asia/Dhaka",
          }).format(new Date(date))
        );
        if (hour >= 0 && hour < 24) {
          hours[hour]++;
          sampled++;
        }
      }
      if (items.length < 100) break;
    }
  } catch {
    return NextResponse.json({ peakHour: null }, { status: 200 });
  }
  if (!sampled) return NextResponse.json({ peakHour: null, sampled: 0 });
  const peakHour = hours.indexOf(Math.max(...hours));
  return NextResponse.json({ peakHour, sampled });
}
