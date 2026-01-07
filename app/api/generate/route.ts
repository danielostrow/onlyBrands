import { NextRequest, NextResponse } from "next/server";
import { generateBrandNames } from "@/lib/claude";
import { checkDomainAvailability } from "@/lib/domain-checker";
import { generateSunbizResult } from "@/lib/sunbiz";
import { generateTrademarkResult } from "@/lib/trademark";
import { BrandInput, BrandResult } from "@/lib/types";

export const runtime = "edge";

export async function POST(request: NextRequest) {
  try {
    const body: BrandInput = await request.json();

    // Check if this is an existing name check (skip AI generation)
    if (body.existingName) {
      const name = body.existingName.trim();

      // Check domain availability for the existing name with preferred TLDs
      const domains = await checkDomainAvailability(name, body.preferredTLDs);

      // Generate SunBiz search link
      const sunbiz = generateSunbizResult(name);

      // Generate USPTO trademark search link
      const trademark = generateTrademarkResult(name);

      const result: BrandResult = {
        name,
        rationale: "Your existing business name - checking availability",
        domains,
        sunbiz,
        trademark,
      };

      return NextResponse.json({ results: [result] });
    }

    // Validate input for generation mode
    if (!body.keywords || body.keywords.length === 0) {
      return NextResponse.json(
        { error: "Keywords are required" },
        { status: 400 }
      );
    }

    if (!body.industry) {
      return NextResponse.json(
        { error: "Industry is required" },
        { status: 400 }
      );
    }

    // Generate brand names using Claude
    const generatedNames = await generateBrandNames(body);

    // For each generated name, check domain availability and generate search links
    const results: BrandResult[] = await Promise.all(
      generatedNames.map(async (generated) => {
        // Check domain availability for the main name with preferred TLDs
        const domains = await checkDomainAvailability(generated.name, body.preferredTLDs);

        // Generate SunBiz search link for Florida business registration
        const sunbiz = generateSunbizResult(generated.name);

        // Generate USPTO trademark search link
        const trademark = generateTrademarkResult(generated.name);

        return {
          name: generated.name,
          rationale: generated.rationale,
          domains,
          sunbiz,
          trademark,
        };
      })
    );

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Error generating brand names:", error);
    return NextResponse.json(
      { error: "Failed to generate brand names" },
      { status: 500 }
    );
  }
}
