import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Florida Brand Finder | AI-Powered Business Name Generator",
  description:
    "Generate unique brand names for your Florida business. Check domain availability, SunBiz registration, and USPTO trademarks all in one place.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <header className="bg-florida-blue text-white py-4">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🌴</span>
                <div>
                  <h1 className="text-xl font-bold">Florida Brand Finder</h1>
                  <p className="text-sm text-blue-200">
                    AI-Powered Business Name Generator
                  </p>
                </div>
              </div>
              <a
                href="https://dos.fl.gov/sunbiz/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-florida-gold transition"
              >
                FL Division of Corporations →
              </a>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-900 text-gray-400 py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p className="mb-2">
              Florida Brand Finder - Helping Florida entrepreneurs find the
              perfect business name
            </p>
            <p className="text-sm">
              Domain availability is approximate. Always verify at the official
              registrar.
              <br />
              Business name availability should be confirmed directly at{" "}
              <a
                href="https://dos.fl.gov/sunbiz/"
                className="text-florida-orange hover:underline"
              >
                SunBiz.org
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
