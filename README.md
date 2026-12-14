# Monetunes homepage

React rebuild of the public Monetunes homepage, for the client pitch. Same sections as [monetunes.com](https://www.monetunes.com/): hero, society logos, the scroll story, pricing, artists, and the FAQ.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173.

The chat button talks to Groq. Add your key in `.env`:

```
GROQ_API_KEY=your-key-here
```

Leave the `VITE_` prefix off. That keeps the key on the server. `.env` is gitignored. The page still loads if the key is missing. The chat just can't reply.

Production build:

```bash
npm run build
npm run preview
```

## Where things live

`src/pages/HomePage.tsx` is the page. Each section is a file in `src/components/home`. Words, artist names, and FAQ answers are in `src/data/content.ts`.

The search field and Sign in don't submit anywhere. They're there so the page looks like the live site. Pricing and the FAQ match what's published there.

`public/llms.txt` is a short plain-text summary for AI crawlers. `robots.txt` and `sitemap.xml` sit next to it.

## One thing that breaks the scroll story

The "Royalties are scattered..." block sticks to the screen while you scroll. That stops working if `<main>` gets `overflow: hidden`. Leave that off.
