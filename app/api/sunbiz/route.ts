import { NextRequest, NextResponse } from "next/server";
import { generateSunbizResult, generateSunbizSearchUrl } from "@/lib/sunbiz";

export const runtime = "edge";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.name) {
      return NextResponse.json(
        { error: "Business name is required" },
        { status: 400 }
      );
    }

    // Generate SunBiz search URL for the business name
    const result = generateSunbizResult(body.name);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error generating SunBiz search:", error);
    return NextResponse.json(
      { error: "Failed to generate SunBiz search link" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const name = searchParams.get("name");

  if (!name) {
    return NextResponse.json(
      { error: "Business name is required as query parameter" },
      { status: 400 }
    );
  }

  const searchUrl = generateSunbizSearchUrl(name);

  return NextResponse.json({
    name,
    searchUrl,
  });
}
