import { NextRequest, NextResponse } from "next/server";
import { checkDomainAvailability, checkMultipleDomains } from "@/lib/domain-checker";

export const runtime = "edge";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Check if we're checking a single name or multiple domains
    if (body.name) {
      // Check all TLDs for a single name
      const results = await checkDomainAvailability(body.name);
      return NextResponse.json({ results });
    }

    if (body.domains && Array.isArray(body.domains)) {
      // Check specific domains
      const results = await checkMultipleDomains(body.domains);
      return NextResponse.json({ results });
    }

    return NextResponse.json(
      { error: "Either 'name' or 'domains' array is required" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error checking domain availability:", error);
    return NextResponse.json(
      { error: "Failed to check domain availability" },
      { status: 500 }
    );
  }
}
