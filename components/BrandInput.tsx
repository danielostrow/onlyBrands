"use client";

import { useState } from "react";
import { BrandInput as BrandInputType, NameFormat } from "@/lib/types";

interface Props {
  onSubmit: (input: BrandInputType) => void;
  onCheckExisting?: (name: string) => void;
  isLoading: boolean;
}

const INDUSTRIES = [
  "Technology",
  "Healthcare",
  "Real Estate",
  "Food & Beverage",
  "Retail",
  "Professional Services",
  "Construction",
  "Tourism & Hospitality",
  "Finance",
  "Education",
  "Other",
];

const STYLES = [
  { value: "modern", label: "Modern & Sleek" },
  { value: "classic", label: "Classic & Timeless" },
  { value: "playful", label: "Playful & Fun" },
  { value: "professional", label: "Professional & Trustworthy" },
  { value: "tech", label: "Tech & Innovative" },
] as const;

const TLD_CATEGORIES = [
  {
    name: "Popular",
    tlds: ["com", "net", "org", "co"],
  },
  {
    name: "Tech",
    tlds: ["io", "ai", "dev", "app", "tech", "software"],
  },
  {
    name: "Business",
    tlds: ["biz", "company", "agency", "consulting", "solutions"],
  },
  {
    name: "Location",
    tlds: ["us", "miami", "nyc", "la"],
  },
  {
    name: "Industry",
    tlds: ["health", "law", "finance", "realty", "store", "shop"],
  },
];

const NAME_FORMATS: { value: NameFormat; label: string; description: string }[] = [
  { value: "single-word", label: "Single Word", description: "One word names like Nike, Apple, Uber" },
  { value: "two-words", label: "Two Words", description: "Two word combos like Facebook, YouTube, PayPal" },
  { value: "made-up", label: "Made-Up Words", description: "Invented words like Spotify, Zillow, Kodak" },
  { value: "acronym", label: "Acronyms", description: "Letter combinations like IBM, BMW, UPS" },
  { value: "compound", label: "Compound Words", description: "Merged words like Instagram, Snapchat" },
  { value: "any", label: "Any Format", description: "Mix of all naming styles" },
];

export default function BrandInput({ onSubmit, onCheckExisting, isLoading }: Props) {
  const [keywords, setKeywords] = useState("");
  const [industry, setIndustry] = useState("");
  const [style, setStyle] = useState<BrandInputType["style"]>("modern");
  const [description, setDescription] = useState("");
  const [preferredTLDs, setPreferredTLDs] = useState<string[]>(["com"]);
  const [customTLD, setCustomTLD] = useState("");
  const [existingName, setExistingName] = useState("");
  const [mode, setMode] = useState<"generate" | "check">("generate");
  const [showAllTLDs, setShowAllTLDs] = useState(false);
  const [nameFormats, setNameFormats] = useState<NameFormat[]>(["any"]);

  const toggleTLD = (tld: string) => {
    setPreferredTLDs((prev) =>
      prev.includes(tld) ? prev.filter((t) => t !== tld) : [...prev, tld]
    );
  };

  const addCustomTLD = () => {
    const tld = customTLD.trim().toLowerCase().replace(/^\./, "");
    if (tld && !preferredTLDs.includes(tld)) {
      setPreferredTLDs((prev) => [...prev, tld]);
      setCustomTLD("");
    }
  };

  const handleCustomTLDKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomTLD();
    }
  };

  const removeCustomTLD = (tld: string) => {
    setPreferredTLDs((prev) => prev.filter((t) => t !== tld));
  };

  // Get all preset TLDs in a flat array
  const allPresetTLDs = TLD_CATEGORIES.flatMap((cat) => cat.tlds);

  // Custom TLDs are ones selected but not in preset list
  const customTLDs = preferredTLDs.filter((tld) => !allPresetTLDs.includes(tld));

  const toggleNameFormat = (format: NameFormat) => {
    setNameFormats((prev) => {
      // If selecting "any", clear others and just use "any"
      if (format === "any") {
        return ["any"];
      }
      // If selecting a specific format, remove "any" if present
      const withoutAny = prev.filter((f) => f !== "any");
      if (prev.includes(format)) {
        // If unselecting and would result in empty, default to "any"
        const newFormats = withoutAny.filter((f) => f !== format);
        return newFormats.length === 0 ? ["any"] : newFormats;
      }
      return [...withoutAny, format];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "check" && existingName.trim()) {
      onSubmit({
        keywords: [existingName.trim()],
        industry: industry || "Other",
        style,
        existingName: existingName.trim(),
        preferredTLDs: preferredTLDs.length > 0 ? preferredTLDs : undefined,
      });
      return;
    }

    const keywordArray = keywords
      .split(",")
      .map((k) => k.trim())
      .filter((k) => k.length > 0);

    if (keywordArray.length === 0 || !industry) {
      return;
    }

    onSubmit({
      keywords: keywordArray,
      industry,
      style,
      description: description || undefined,
      preferredTLDs: preferredTLDs.length > 0 ? preferredTLDs : undefined,
      nameFormats: nameFormats.length > 0 ? nameFormats : undefined,
    });
  };

  return (
    <div className="space-y-6">
      {/* Mode Toggle */}
      <div className="flex rounded-lg bg-gray-100 p-1">
        <button
          type="button"
          onClick={() => setMode("generate")}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition ${
            mode === "generate"
              ? "bg-white shadow text-gray-900"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Generate New Names
        </button>
        <button
          type="button"
          onClick={() => setMode("check")}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition ${
            mode === "check"
              ? "bg-white shadow text-gray-900"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Check Existing Name
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {mode === "check" ? (
          <div>
            <label
              htmlFor="existingName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Your Business Name
            </label>
            <input
              type="text"
              id="existingName"
              value={existingName}
              onChange={(e) => setExistingName(e.target.value)}
              placeholder="e.g., SunCoast Ventures"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-florida-orange focus:border-transparent transition"
              required
            />
            <p className="mt-1 text-sm text-gray-500">
              Enter your business name to check domain, SunBiz, and trademark availability
            </p>
          </div>
        ) : (
          <>
            <div>
              <label
                htmlFor="keywords"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Keywords (comma-separated)
              </label>
              <input
                type="text"
                id="keywords"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g., sun, coast, palm, beach, innovative"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-florida-orange focus:border-transparent transition"
                required
              />
              <p className="mt-1 text-sm text-gray-500">
                Enter words that describe your business or brand
              </p>
            </div>

            <div>
              <label
                htmlFor="industry"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Industry
              </label>
              <select
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-florida-orange focus:border-transparent transition"
                required
              >
                <option value="">Select your industry</option>
                {INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand Style
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {STYLES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setStyle(s.value)}
                    className={`px-4 py-3 rounded-lg border-2 text-sm font-medium transition ${
                      style === s.value
                        ? "border-florida-orange bg-florida-orange text-white"
                        : "border-gray-300 hover:border-florida-orange"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name Format
              </label>
              <p className="text-xs text-gray-500 mb-3">
                Select one or more naming styles (or &quot;Any Format&quot; for variety)
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {NAME_FORMATS.map((format) => (
                  <button
                    key={format.value}
                    type="button"
                    onClick={() => toggleNameFormat(format.value)}
                    className={`px-4 py-3 rounded-lg border-2 text-left transition ${
                      nameFormats.includes(format.value)
                        ? "border-florida-blue bg-florida-blue text-white"
                        : "border-gray-300 hover:border-florida-blue"
                    }`}
                  >
                    <div className="text-sm font-medium">{format.label}</div>
                    <div className={`text-xs mt-0.5 ${
                      nameFormats.includes(format.value) ? "text-blue-100" : "text-gray-500"
                    }`}>
                      {format.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Additional Details (optional)
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell us more about your business, target audience, or any specific requirements..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-florida-orange focus:border-transparent transition"
                rows={3}
              />
            </div>
          </>
        )}

        {/* Domain Extensions Section */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Domain Extensions to Check
            </label>
            <button
              type="button"
              onClick={() => setShowAllTLDs(!showAllTLDs)}
              className="text-sm text-florida-orange hover:underline"
            >
              {showAllTLDs ? "Show Less" : "Show All Options"}
            </button>
          </div>

          {/* Selected TLDs */}
          {preferredTLDs.length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-gray-500 mb-1">Selected ({preferredTLDs.length}):</p>
              <div className="flex flex-wrap gap-2">
                {preferredTLDs.map((tld) => (
                  <span
                    key={tld}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-florida-blue text-white rounded-full text-sm"
                  >
                    .{tld}
                    <button
                      type="button"
                      onClick={() => removeCustomTLD(tld)}
                      className="hover:bg-blue-800 rounded-full p-0.5"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* TLD Categories */}
          <div className={`space-y-3 ${showAllTLDs ? "" : "max-h-32 overflow-hidden"}`}>
            {TLD_CATEGORIES.map((category) => (
              <div key={category.name}>
                <p className="text-xs font-medium text-gray-500 mb-1">{category.name}</p>
                <div className="flex flex-wrap gap-1.5">
                  {category.tlds.map((tld) => (
                    <button
                      key={tld}
                      type="button"
                      onClick={() => toggleTLD(tld)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition ${
                        preferredTLDs.includes(tld)
                          ? "bg-florida-blue text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      .{tld}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Custom TLD Input */}
          <div className="mt-3 pt-3 border-t border-gray-200">
            <p className="text-xs font-medium text-gray-500 mb-1">Add Custom TLD</p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">.</span>
                <input
                  type="text"
                  value={customTLD}
                  onChange={(e) => setCustomTLD(e.target.value.replace(/[^a-zA-Z0-9]/g, ""))}
                  onKeyDown={handleCustomTLDKeyDown}
                  placeholder="xyz"
                  className="w-full pl-6 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-florida-orange focus:border-transparent"
                  maxLength={10}
                />
              </div>
              <button
                type="button"
                onClick={addCustomTLD}
                disabled={!customTLD.trim()}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  customTLD.trim()
                    ? "bg-gray-800 text-white hover:bg-gray-900"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Add
              </button>
            </div>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            We&apos;ll check availability for all selected extensions
          </p>
        </div>

        <button
          type="submit"
          disabled={
            isLoading ||
            preferredTLDs.length === 0 ||
            (mode === "generate" && (!keywords || !industry)) ||
            (mode === "check" && !existingName.trim())
          }
          className={`w-full py-4 px-6 rounded-lg text-white font-semibold text-lg transition ${
            isLoading ||
            preferredTLDs.length === 0 ||
            (mode === "generate" && (!keywords || !industry)) ||
            (mode === "check" && !existingName.trim())
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-florida-orange hover:bg-orange-600"
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="animate-spin h-5 w-5"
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
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              {mode === "check" ? "Checking..." : "Generating Names..."}
            </span>
          ) : mode === "check" ? (
            "Check Availability"
          ) : (
            "Generate Brand Names"
          )}
        </button>
      </form>
    </div>
  );
}
