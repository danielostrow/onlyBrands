"use client";

import { BrandResult } from "@/lib/types";

interface Props {
  result: BrandResult;
}

export default function NameCard({ result }: Props) {
  const availableDomains = result.domains.filter((d) => d.available);
  const unavailableDomains = result.domains.filter((d) => !d.available);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{result.name}</h3>
        <p className="text-gray-600 mb-4">{result.rationale}</p>

        {/* Domain Availability */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Domain Availability
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.domains.map((domain) => (
              <span
                key={domain.domain}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  domain.available
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                .{domain.tld} {domain.available ? "Available" : "Taken"}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4 border-t border-gray-100">
          <a
            href={result.sunbiz.searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-4 py-3 bg-florida-blue text-white rounded-lg hover:bg-blue-900 transition"
          >
            <span className="font-medium">Check FL Business Registration</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>

          <a
            href={result.trademark.searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-4 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
          >
            <span className="font-medium">Check USPTO Trademark</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>

          {availableDomains.length > 0 && (
            <a
              href={`https://www.namecheap.com/domains/registration/results/?domain=${result.name.toLowerCase()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full px-4 py-3 bg-florida-orange text-white rounded-lg hover:bg-orange-600 transition"
            >
              <span className="font-medium">Register Domain</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Status Footer */}
      <div
        className={`px-6 py-3 ${
          availableDomains.length > 0 ? "bg-green-50" : "bg-yellow-50"
        }`}
      >
        <p
          className={`text-sm font-medium ${
            availableDomains.length > 0 ? "text-green-700" : "text-yellow-700"
          }`}
        >
          {availableDomains.length > 0
            ? `${availableDomains.length} domain${availableDomains.length > 1 ? "s" : ""} potentially available`
            : "All common domains appear taken - check alternatives"}
        </p>
      </div>
    </div>
  );
}
