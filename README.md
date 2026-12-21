# Yellostack ORG website

Fourteen pages, eight service sectors, English/Arabic layouts, GSAP/ScrollTrigger animation, Lenis scrolling and the Ask Yello avatar demo.

## Import into Vercel

1. Import `keshvbuilds-ai/YellostackORGwebsite`, branch `main`.
2. Use the repository root and **Other** framework preset. `vercel.json` configures `npm ci`, `npm run build` and output directory `dist`.
3. Deploy. No environment variables are needed for the manager's visual review or avatar demo.

The repository includes `/api/agent` as a Vercel Node.js function. For live answers, add `OPENAI_API_KEY` in Vercel Environment Variables, redeploy, then uncheck **Animation demo**. Optional variables: `OPENAI_CHAT_MODEL` and `AGENT_DAILY_REQUEST_LIMIT`. Never use a public/client environment-variable prefix for the key.

The assistant uses lightweight service-catalogue retrieval, not the original Royal Academy RAG. Its rate limits are in-memory per instance; public live-AI rollout requires shared abuse/budget controls. The demo makes no API calls. The contact form prepares an email draft; it does not send automatically.

Canonical URLs default to `https://yellostack.org`. Set build variable `SITE_URL` if the final domain differs. For manager-only review, enable Vercel Deployment Protection or keep the preview link private. No custom domain is configured by this repository.

## Local development

Requires Node.js 24.

```sh
npm ci
npm run dev
```

Open the printed URL (normally port 4173). Predev builds the site. After edits, run `npm run build` and refresh; there is no hot-reload watcher.

```sh
npm run build
npm run check
npm run check:seo
node scripts/test-agent.mjs
```

## Source layout

- `scripts/`: static templates and verification.
- `src/`: styles, animation, localisation and assistant UI.
- `public/assets/`: website imagery, videos and company profile.
- `public/sectors.json`: service catalogue.
- `server/agent.mjs`: server-only retrieval and OpenAI integration.
- `api/agent.js`: Vercel endpoint adapter.
- `server.mjs`: local preview server.

Generated output, local research, credentials, browser captures, dependencies and the unrelated RAG folder are excluded from Git. Vercel rebuilds the site from source.

Sector photography is illustrative. The Brain design is from Open Bot Avatar; its MIT notice is in `OPEN-BOT-AVATAR-LICENSE.txt`.
