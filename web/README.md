# IEEE RAS of IIT website

Needs Node 22.

```bash
npm ci
cp .env.example .env.local
npm run dev      # http://localhost:3000
npm run check    # lint, type check and tests
npm run build
```

## Settings

Real values go in `.env.local`, which git ignores. `.env.example` lists the names.

## Pages

Public pages are in `src/app/(frontend)`, shared header and footers in `src/components`.
Colours are variables at the top of `globals.css`. Content is placeholder text until the database is connected.
