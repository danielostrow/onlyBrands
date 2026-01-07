"use client";

import { useState, useMemo } from "react";
import { BrandResult } from "@/lib/types";
import NameCard from "./NameCard";

interface Props {
  results: BrandResult[];
  onReset: () => void;
  onGenerateMore: () => void;
  isLoadingMore: boolean;
}

type SortOption = "availability" | "name" | "newest";

export default function ResultsList({
  results,
  onReset,
  onGenerateMore,
  isLoadingMore,
}: Props) {
  const [domainFilters, setDomainFilters] = useState<string[]>([]);

  // Dynamically get unique TLDs from results
  const availableTLDs = useMemo(() => {
    const tldSet = new Set<string>();
    results.forEach((result) => {
      result.domains.forEach((domain) => {
        tldSet.add(domain.tld);
      });
    });
    // Sort with common TLDs first, then alphabetically
    const commonOrder = ["com", "net", "org", "co", "io", "ai", "dev", "app"];
    return Array.from(tldSet).sort((a, b) => {
      const aIndex = commonOrder.indexOf(a);
      const bIndex = commonOrder.indexOf(b);
      if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [results]);
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("availability");

  // Filter and sort results
  const filteredResults = useMemo(() => {
    let filtered = [...results];

    // Filter by specific domain availability
    if (domainFilters.length > 0) {
      filtered = filtered.filter((result) =>
        domainFilters.some((tld) =>
          result.domains.some((d) => d.tld === tld && d.available)
        )
      );
    }

    // Filter to only show results with at least one available domain
    if (showOnlyAvailable) {
      filtered = filtered.filter((result) =>
        result.domains.some((d) => d.available)
      );
    }

    // Sort results
    switch (sortBy) {
      case "availability":
        filtered.sort((a, b) => {
          const aAvailable = a.domains.filter((d) => d.available).length;
          const bAvailable = b.domains.filter((d) => d.available).length;
          return bAvailable - aAvailable;
        });
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
        // Keep original order (newest first since they're appended)
        filtered.reverse();
        break;
    }

    return filtered;
  }, [results, domainFilters, showOnlyAvailable, sortBy]);

  const toggleDomainFilter = (tld: string) => {
    setDomainFilters((prev) =>
      prev.includes(tld) ? prev.filter((t) => t !== tld) : [...prev, tld]
    );
  };

  const clearFilters = () => {
    setDomainFilters([]);
    setShowOnlyAvailable(false);
  };

  const hasActiveFilters = domainFilters.length > 0 || showOnlyAvailable;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Generated Brand Names
          </h2>
          <p className="text-gray-600">
            {filteredResults.length} of {results.length} names
            {hasActiveFilters && " (filtered)"}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onGenerateMore}
            disabled={isLoadingMore}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              isLoadingMore
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-florida-orange text-white hover:bg-orange-600"
            }`}
          >
            {isLoadingMore ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Generating...
              </span>
            ) : (
              "+ Generate More"
            )}
          </button>
          <button
            onClick={onReset}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
          >
            Start Over
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          {/* Domain Filters */}
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Filter by available domain:
            </label>
            <div className="flex flex-wrap gap-2">
              {availableTLDs.map((tld) => (
                <button
                  key={tld}
                  onClick={() => toggleDomainFilter(tld)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${
                    domainFilters.includes(tld)
                      ? "bg-florida-blue text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  .{tld}
                </button>
              ))}
            </div>
          </div>

          {/* Additional Filters */}
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showOnlyAvailable}
                onChange={(e) => setShowOnlyAvailable(e.target.checked)}
                className="w-4 h-4 text-florida-orange rounded focus:ring-florida-orange"
              />
              <span className="text-sm text-gray-700">Has available domains</span>
            </label>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-florida-orange focus:border-florida-orange"
            >
              <option value="availability">Sort: Most Available</option>
              <option value="name">Sort: A-Z</option>
              <option value="newest">Sort: Newest First</option>
            </select>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-florida-orange hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filteredResults.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredResults.map((result, index) => (
            <NameCard key={`${result.name}-${index}`} result={result} />
          ))}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl p-8 text-center">
          <p className="text-gray-600">
            No names match your current filters.{" "}
            <button
              onClick={clearFilters}
              className="text-florida-orange hover:underline"
            >
              Clear filters
            </button>{" "}
            or{" "}
            <button
              onClick={onGenerateMore}
              className="text-florida-orange hover:underline"
            >
              generate more names
            </button>
            .
          </p>
        </div>
      )}

      {/* Next Steps */}
      <div className="mt-8 p-6 bg-blue-50 rounded-xl">
        <h3 className="font-semibold text-blue-900 mb-2">Next Steps</h3>
        <ul className="text-blue-800 space-y-2 text-sm">
          <li className="flex items-start gap-2">
            <span className="font-bold">1.</span>
            Click &quot;Check FL Business Registration&quot; to verify the name isn&apos;t
            already registered in Florida via SunBiz
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold">2.</span>
            Click &quot;Check USPTO Trademark&quot; to search for existing federal
            trademarks
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold">3.</span>
            Register your preferred domain while it&apos;s available
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold">4.</span>
            File your business registration with{" "}
            <a
              href="https://dos.fl.gov/sunbiz/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-600"
            >
              Florida Division of Corporations
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
