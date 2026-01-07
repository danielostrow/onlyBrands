"use client";

import { useState } from "react";
import BrandInput from "@/components/BrandInput";
import ResultsList from "@/components/ResultsList";
import LoadingState from "@/components/LoadingState";
import { BrandInput as BrandInputType, BrandResult } from "@/lib/types";

export default function Home() {
  const [results, setResults] = useState<BrandResult[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastInput, setLastInput] = useState<BrandInputType | null>(null);

  const handleSubmit = async (input: BrandInputType) => {
    setIsLoading(true);
    setError(null);
    setLastInput(input);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });

      if (!response.ok) {
        throw new Error("Failed to generate brand names");
      }

      const data = await response.json();
      setResults(data.results);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateMore = async () => {
    if (!lastInput) return;

    setIsLoadingMore(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(lastInput),
      });

      if (!response.ok) {
        throw new Error("Failed to generate more names");
      }

      const data = await response.json();
      // Append new results, filtering out duplicates by name
      setResults((prev) => {
        if (!prev) return data.results;
        const existingNames = new Set(prev.map((r) => r.name.toLowerCase()));
        const newResults = data.results.filter(
          (r: BrandResult) => !existingNames.has(r.name.toLowerCase())
        );
        return [...prev, ...newResults];
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate more names"
      );
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
    setLastInput(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {!results && !isLoading && (
        <>
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Find the Perfect Name for Your Florida Business
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI generates unique brand names and instantly checks domain
              availability, Florida SunBiz registration, and USPTO trademarks.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
            <BrandInput onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-3">🤖</div>
              <h3 className="font-semibold text-lg mb-2">AI-Powered Names</h3>
              <p className="text-gray-600 text-sm">
                Claude AI generates creative, memorable brand names tailored to
                your Florida business.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-3">🌐</div>
              <h3 className="font-semibold text-lg mb-2">Domain Checking</h3>
              <p className="text-gray-600 text-sm">
                Instantly see if .com, .io, .co, .net, and .ai domains are
                available for each name.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-3xl mb-3">🌴</div>
              <h3 className="font-semibold text-lg mb-2">
                Florida SunBiz Search
              </h3>
              <p className="text-gray-600 text-sm">
                Direct links to search Florida&apos;s Division of Corporations
                database for each generated name.
              </p>
            </div>
          </div>
        </>
      )}

      {isLoading && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <LoadingState />
        </div>
      )}

      {error && (
        <div className="max-w-2xl mx-auto bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <p className="text-red-800 font-medium mb-4">{error}</p>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Try Again
          </button>
        </div>
      )}

      {results && !isLoading && (
        <ResultsList
          results={results}
          onReset={handleReset}
          onGenerateMore={handleGenerateMore}
          isLoadingMore={isLoadingMore}
        />
      )}
    </div>
  );
}
