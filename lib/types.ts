export type NameFormat =
  | "single-word"
  | "two-words"
  | "made-up"
  | "acronym"
  | "compound"
  | "any";

export interface BrandInput {
  keywords: string[];
  industry: string;
  style: "modern" | "classic" | "playful" | "professional" | "tech";
  description?: string;
  preferredTLDs?: string[];
  existingName?: string;
  nameFormats?: NameFormat[];
}

export interface GeneratedName {
  name: string;
  rationale: string;
  domainSuggestions: string[];
}

export interface DomainResult {
  domain: string;
  available: boolean;
  tld: string;
}

export interface SunbizResult {
  searchUrl: string;
  name: string;
}

export interface TrademarkResult {
  searchUrl: string;
  name: string;
}

export interface BrandResult {
  name: string;
  rationale: string;
  domains: DomainResult[];
  sunbiz: SunbizResult;
  trademark: TrademarkResult;
}

export interface GenerateResponse {
  names: GeneratedName[];
}

export interface CheckAvailabilityResponse {
  results: BrandResult[];
}
