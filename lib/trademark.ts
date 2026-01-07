import { TrademarkResult } from "./types";

// USPTO Trademark Search (new system - TESS was retired Nov 2023)
// Main search page: https://tmsearch.uspto.gov/

export function generateUSPTOSearchUrl(brandName: string): string {
  // The new USPTO trademark search system
  // Try using query parameter for search term
  const encodedName = encodeURIComponent(brandName);
  return `https://tmsearch.uspto.gov/search/search-results?query=${encodedName}&section=all`;
}

// Link to the main USPTO trademark search page
export function getUSPTOSearchPageUrl(): string {
  return "https://tmsearch.uspto.gov/";
}

export function generateTrademarkResult(brandName: string): TrademarkResult {
  return {
    name: brandName,
    searchUrl: generateUSPTOSearchUrl(brandName),
  };
}

// Generate a simple Google search for trademark info as backup
export function generateGoogleTrademarkSearch(brandName: string): string {
  const query = encodeURIComponent(`"${brandName}" trademark registered site:uspto.gov`);
  return `https://www.google.com/search?q=${query}`;
}
