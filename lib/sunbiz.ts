import { SunbizResult } from "./types";

// Florida SunBiz search URL generator
// SunBiz is Florida's Division of Corporations database at dos.fl.gov/sunbiz/
// URL format: https://search.sunbiz.org/Inquiry/CorporationSearch/SearchResults/EntityName/{name}/Page1?searchNameOrder={NAME}

export function generateSunbizSearchUrl(businessName: string): string {
  // Link to search form with pre-filled search term
  const encodedName = encodeURIComponent(businessName);
  return `https://search.sunbiz.org/Inquiry/CorporationSearch/ByName?SearchTerm=${encodedName}`;
}

export function generateSunbizResult(businessName: string): SunbizResult {
  return {
    name: businessName,
    searchUrl: generateSunbizSearchUrl(businessName),
  };
}

// Generate direct link to SunBiz entity name search page (form)
export function getSunbizDirectSearchUrl(): string {
  return "https://search.sunbiz.org/Inquiry/CorporationSearch/ByName";
}

// Additional SunBiz search types for future use
export const SUNBIZ_SEARCH_TYPES = {
  entityName: "EntityName",
  officerName: "OfficerRegisteredAgentName",
  registeredAgent: "RegisteredAgentName",
  fictitiousName: "FictitiousName",
} as const;
