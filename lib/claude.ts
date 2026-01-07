import { BrandInput, GeneratedName } from "./types";

const systemPrompt = `You are a creative branding expert specializing in Florida businesses. Generate unique, memorable brand names based on the user's criteria.

For each name you generate, provide:
1. The name itself (keep it short, memorable, and easy to spell)
2. A brief rationale explaining why this name works for their brand
3. 2-3 domain variations (e.g., if the name is "SunCoast", suggest suncoast.com, getsuncoast.com, suncoasthq.com)

Focus on names that:
- Are easy to pronounce and remember
- Work well as a domain name
- Haven't been obviously overused
- Reflect Florida's sunny, vibrant business culture when appropriate

Return your response as a JSON array with the following structure:
[
  {
    "name": "BrandName",
    "rationale": "Brief explanation of why this name works",
    "domainSuggestions": ["brandname.com", "getbrandname.com", "brandnamehq.com"]
  }
]

Generate exactly 10 unique brand name suggestions.`;

function getNameFormatInstructions(formats: string[] | undefined): string {
  if (!formats || formats.length === 0 || formats.includes("any")) {
    return "Use a variety of naming styles.";
  }

  const formatDescriptions: Record<string, string> = {
    "single-word": "single real words (like Nike, Apple, Uber)",
    "two-words": "two-word combinations (like Facebook, YouTube, PayPal)",
    "made-up": "invented/made-up words that sound appealing (like Spotify, Zillow, Kodak)",
    "acronym": "acronyms or letter combinations (like IBM, BMW, UPS)",
    "compound": "compound words that merge concepts (like Instagram, Snapchat)",
  };

  const selected = formats
    .filter((f) => f !== "any" && formatDescriptions[f])
    .map((f) => formatDescriptions[f]);

  if (selected.length === 0) {
    return "Use a variety of naming styles.";
  }

  return `Focus on these naming styles: ${selected.join("; ")}.`;
}

export async function generateBrandNames(
  input: BrandInput
): Promise<GeneratedName[]> {
  const nameFormatInstructions = getNameFormatInstructions(input.nameFormats);

  const userPrompt = `Generate brand names for a Florida business with the following criteria:

Keywords: ${input.keywords.join(", ")}
Industry: ${input.industry}
Style: ${input.style}
Name Format Preference: ${nameFormatInstructions}
${input.description ? `Additional context: ${input.description}` : ""}

Remember to return ONLY a valid JSON array with 10 brand name suggestions.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY || "",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: userPrompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Anthropic API error:", response.status, errorText);
    throw new Error(`Anthropic API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.content[0];

  if (content.type !== "text") {
    throw new Error("Unexpected response type");
  }

  try {
    const parsed = JSON.parse(content.text);
    return parsed as GeneratedName[];
  } catch {
    // Try to extract JSON from the response if it's wrapped in other text
    const jsonMatch = content.text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as GeneratedName[];
    }
    throw new Error("Failed to parse brand names from response");
  }
}
