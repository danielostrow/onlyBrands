"use client";

export default function LoadingState() {
  return (
    <div className="text-center py-12">
      <div className="inline-flex items-center justify-center w-16 h-16 mb-6">
        <svg
          className="animate-spin h-16 w-16 text-florida-orange"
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
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        Generating Your Brand Names
      </h3>
      <p className="text-gray-600 mb-4">
        Our AI is crafting unique names for your Florida business...
      </p>
      <div className="space-y-2 text-sm text-gray-500">
        <p>Analyzing keywords and industry...</p>
        <p>Generating creative name combinations...</p>
        <p>Checking domain availability...</p>
        <p>Preparing SunBiz search links...</p>
      </div>
    </div>
  );
}
