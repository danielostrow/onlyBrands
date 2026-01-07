import { DomainResult } from "./types";

const DEFAULT_TLDS = ["com", "io", "co", "net", "ai"];

async function checkDomainViaDNS(domain: string): Promise<boolean> {
  try {
    // Use DNS lookup to check if domain resolves
    // If it doesn't resolve, it might be available
    const response = await fetch(
      `https://dns.google/resolve?name=${domain}&type=A`
    );
    const data = await response.json();

    // If there's no answer or NXDOMAIN, domain might be available
    if (data.Status === 3 || !data.Answer) {
      return true; // Potentially available
    }
    return false; // Domain resolves, likely taken
  } catch {
    // On error, assume unavailable to be safe
    return false;
  }
}

async function checkDomainViaRDAP(domain: string): Promise<boolean> {
  try {
    // RDAP lookup for domain registration status
    const tld = domain.split(".").pop();
    const rdapUrl = `https://rdap.verisign.com/com/v1/domain/${domain}`;

    const response = await fetch(rdapUrl, {
      headers: { Accept: "application/rdap+json" },
    });

    if (response.status === 404) {
      return true; // Domain not found = available
    }
    return false; // Domain exists
  } catch {
    // Fall back to DNS check
    return checkDomainViaDNS(domain);
  }
}

export async function checkDomainAvailability(
  baseName: string,
  preferredTLDs?: string[]
): Promise<DomainResult[]> {
  // Clean the name for domain use
  const cleanName = baseName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .trim();

  // Use provided TLDs or default list
  const tldsToCheck = preferredTLDs && preferredTLDs.length > 0
    ? preferredTLDs.map(tld => tld.replace(/^\./, "")) // Remove leading dots if any
    : DEFAULT_TLDS;

  // Check each TLD in parallel
  const checks = tldsToCheck.map(async (tld) => {
    const domain = `${cleanName}.${tld}`;
    const available = await checkDomainViaDNS(domain);

    return {
      domain,
      available,
      tld,
    };
  });

  const resolvedResults = await Promise.all(checks);
  return resolvedResults;
}

export async function checkMultipleDomains(
  domains: string[]
): Promise<DomainResult[]> {
  const checks = domains.map(async (domain) => {
    const available = await checkDomainViaDNS(domain);
    const tld = domain.split(".").pop() || "";

    return {
      domain,
      available,
      tld,
    };
  });

  return Promise.all(checks);
}
