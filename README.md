# 🌱 Plant Doctor

Photo-based plant pest &amp; disease diagnostic app. Upload a leaf or fruit photo and get the most likely pest, disease, or nutrient deficiency — together with **organic** and **chemical** treatment suggestions plus prevention tips.

Powered by **OpenAI Vision (GPT-4o-mini)** when an API key is configured. Falls back to a deterministic demo mode otherwise, so you can explore the full app flow without any API cost.

## Features

- 📷 Click or drag-and-drop photo upload (JPG / PNG / WebP, up to 8 MB)
- 🤖 Real AI mode powered by OpenAI Vision when `OPENAI_API_KEY` is set; deterministic mock fallback otherwise
- 🌿 Curated catalogue of pests &amp; diseases — *anthracnose, mealybug, powdery mildew, phytophthora root rot, thrips, fall armyworm, cercospora leaf spot, nitrogen deficiency,* …
- 🧪 Organic and chemical treatment options + prevention tips
- 📝 Care log persisted in browser localStorage (no DB required)
- 🌗 Light &amp; dark mode follow OS preference
- ⚡ Confidence scores and ranked alternatives for each diagnosis

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- API route at `/api/diagnose` — OpenAI Vision via `fetch`, no extra dependency

## Quick Start

```bash
git clone https://github.com/qiqiheras-eng/plant-doctor.git
cd plant-doctor
npm install

cp .env.example .env.local
# edit .env.local and set OPENAI_API_KEY=sk-...

npm run dev
# → http://localhost:3000
```

If you skip the `.env.local` step the app still works — it just uses demo mode.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | optional | Enables real AI diagnosis. Get one at <https://platform.openai.com/api-keys>. |
| `OPENAI_MODEL` | optional | Defaults to `gpt-4o-mini`. Override with another vision-capable model (e.g. `gpt-4o`). |

When `OPENAI_API_KEY` is **not** set, the app falls back to demo mode (deterministic mock diagnosis based on a hash of the image bytes).

## Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm run start    # run production build
npm run lint     # eslint
```

## Project Layout

```
src/
├─ app/
│  ├─ api/diagnose/route.ts   # POST /api/diagnose
│  ├─ history/page.tsx        # care log
│  ├─ about/page.tsx          # about &amp; disclaimer
│  ├─ page.tsx                # home (upload + diagnosis)
│  ├─ layout.tsx              # shell + nav
│  └─ globals.css             # Tailwind + design tokens
├─ components/
│  ├─ UploadForm.tsx          # drag-and-drop upload
│  └─ DiagnosisCard.tsx       # diagnosis result UI
└─ lib/
   ├─ diseases.ts             # curated pest/disease catalogue
   ├─ diagnose.ts             # OpenAI + mock diagnosis engine
   ├─ storage.ts              # localStorage helpers for care log
   └─ types.ts                # shared TypeScript types
```

## How the AI Mode Works

`src/lib/diagnose.ts` exports `diagnose(bytes, mime)`:

1. If `OPENAI_API_KEY` is set, it sends the image (as a base64 data URL) to `gpt-4o-mini` with a system prompt that includes the **full disease catalogue**. The model is asked to return strict JSON: `{ primaryId, primaryConfidence, alternatives }`.
2. The response IDs are resolved back to the curated `DiseaseInfo` records — so users always get the validated treatment recommendations from the catalogue, not whatever text the LLM might hallucinate.
3. If the OpenAI call fails for any reason (network, quota, auth), the request transparently falls back to the deterministic mock so the user never sees an error.

To swap to a different vision provider (Gemini, Plant.id, Claude, etc.), replace `openaiDiagnose()` in `src/lib/diagnose.ts`.

## Deploy to Vercel

```bash
npm i -g vercel
vercel
# add OPENAI_API_KEY in the Vercel dashboard → Project → Settings → Environment Variables
```

Or click the import button on <https://vercel.com/new>, select this repo, and add `OPENAI_API_KEY` in the project settings. Demo mode also works on Vercel without any env vars.

## Roadmap

- [ ] Stream diagnosis tokens for nicer UX
- [ ] Sync care log to Supabase / Firebase
- [ ] PWA + offline diagnosis (TFLite / ONNX in browser)
- [ ] Push notifications for care reminders
- [ ] Multi-language toggle (EN / ID / ES …)
- [ ] Export care log to PDF / CSV

## Disclaimer

Diagnosis results are **indicative only** and **do not replace** consultation with a qualified agronomist or extension officer. For commercial crops, always confirm with a local plant pathologist before applying pesticides.

## License

MIT
