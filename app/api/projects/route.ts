import { NextRequest, NextResponse } from "next/server";
import { getPaginatedProjects } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const parsedPage = Number.parseInt(searchParams.get("page") || "1", 10);
  const parsedLimit = Number.parseInt(searchParams.get("limit") || "10", 10);
  const page = Number.isInteger(parsedPage) && parsedPage >= 1 ? Math.min(parsedPage, 1000) : 1;
  const limit =
    Number.isInteger(parsedLimit) && parsedLimit >= 1 ? Math.min(parsedLimit, 50) : 10;
  const query = (searchParams.get("q") || "").slice(0, 100);

  try {
    const result = await getPaginatedProjects({ page, limit, query });
    return NextResponse.json(result);
  } catch (error) {
    console.error("API /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to fetch paginated projects" },
      { status: 500 }
    );
  }
}
