# Florida Brand Name Generator

A Next.js application that generates brand names for Florida businesses using AI, with automatic checks for domain availability, Florida business registration, and trademark conflicts.

## Features

- AI-powered brand name generation using Claude (Anthropic)
- Real-time domain availability checking for .com, .io, .co, .net, and .ai TLDs
- Direct search links to Florida Division of Corporations (SunBiz)
- Direct search links to USPTO trademark database
- Customizable naming preferences (single-word, two-word, made-up, acronym, compound)
- Style selection (modern, classic, playful, professional, tech)
- Industry-specific suggestions

## Tech Stack

- Next.js 15.5
- React 18
- TypeScript
- Tailwind CSS
- Anthropic Claude API
- Cloudflare Pages deployment support

## Prerequisites

- Node.js 20.x or later
- npm or yarn
- Anthropic API key

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd domainFinder
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.local.example .env.local
```

4. Add your Anthropic API key to `.env.local`:
```
ANTHROPIC_API_KEY=your-api-key-here
```

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building

Create a production build:

```bash
npm run build
```

Run the production server:

```bash
npm start
```

## Deployment

### Cloudflare Pages

Build for Cloudflare Pages:

```bash
npm run pages:build
```

Preview the Cloudflare Pages build locally:

```bash
npm run pages:preview
```

Deploy to Cloudflare Pages:

```bash
npm run pages:deploy
```

### Vercel

The application is compatible with Vercel deployment. Connect your repository to Vercel and add the `ANTHROPIC_API_KEY` environment variable in the project settings.

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── domain/      # Domain availability checking
│   │   ├── generate/    # Brand name generation
│   │   └── sunbiz/      # Florida SunBiz search
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── BrandInput.tsx
│   ├── LoadingState.tsx
│   ├── NameCard.tsx
│   └── ResultsList.tsx
├── lib/
│   ├── claude.ts        # Anthropic API integration
│   ├── domain-checker.ts
│   ├── sunbiz.ts
│   ├── trademark.ts
│   └── types.ts
└── public/
```

## API Endpoints

### POST `/api/generate`

Generates brand names and checks their availability.

**Request Body:**
```json
{
  "keywords": ["keyword1", "keyword2"],
  "industry": "Industry name",
  "style": "modern",
  "nameFormats": ["single-word", "two-words"],
  "description": "Optional additional context"
}
```

**Response:**
```json
{
  "results": [
    {
      "name": "BrandName",
      "rationale": "Explanation",
      "domains": [
        {
          "domain": "brandname.com",
          "available": true,
          "tld": "com"
        }
      ],
      "sunbiz": {
        "searchUrl": "https://...",
        "name": "BrandName"
      },
      "trademark": {
        "searchUrl": "https://...",
        "name": "BrandName"
      }
    }
  ]
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key | Yes |

## License

MIT

## Contributing

Contributions are welcome. Please open an issue or submit a pull request.
