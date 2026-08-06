# noctua

Herramienta de investigación visual: escribe un tema y obtén un tablero con resumen (Wikipedia), referencias web (Tavily), imágenes (Unsplash) y videos (YouTube). Las tarjetas llegan en streaming a medida que cada fuente responde.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (tokens en `src/app/globals.css`)
- Framer Motion (animación de tarjetas)

## Setup

```bash
npm install
cp .env.example .env.local   # y rellena las keys que tengas
npm run dev
```

Abre http://localhost:3000

## API keys

Todas son opcionales — si falta una key, esa fuente se omite y el resto funciona. Wikipedia no requiere key.

| Variable | Dónde obtenerla | Aporta |
|---|---|---|
| `GEMINI_API_KEY` | https://aistudio.google.com → Get API key (gratis) | Síntesis IA: overview, puntos clave, subtemas y limpieza del query |
| `TAVILY_API_KEY` | https://tavily.com (tier gratis) | Referencias web con citas |
| `YOUTUBE_API_KEY` | Google Cloud Console → habilitar "YouTube Data API v3" → credenciales → API key | Videos |
| `UNSPLASH_ACCESS_KEY` | https://unsplash.com/developers → nueva app (tier gratis) | Imágenes |

## Comandos

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción
- `npm run start` — servidor de producción
- `npm run lint` — ESLint

## Estructura

- `src/app/api/research/route.ts` — endpoint `GET /api/research?q=...`, responde NDJSON en streaming (un evento por línea: `card` | `done` | `error`).
- `src/server/gemini.ts` — síntesis con Gemini (modelo `gemini-flash-latest`): genera la tarjeta `overview` y limpia el query antes de consultar las fuentes.
- `src/server/sources/` — una función por fuente (`wikipedia`, `tavily`, `youtube`, `unsplash`); cada una captura sus propios errores y devuelve `ResearchCard[]`.
- `src/types/research.ts` — tipos compartidos (`ResearchCard`, `ResearchEvent`).
- `src/components/research-board.tsx` — cliente que consume el stream y acumula tarjetas.
- `src/components/cards/` — tarjetas por tipo: `summary`, `article`, `image`, `video`.
