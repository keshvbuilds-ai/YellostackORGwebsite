# Yello assistant setup

The widget currently opens in **Animation demo** mode for design review. Use **Play all states**, click a state chip, or send a message to preview the local simulated response. No API calls occur in demo mode. “Listening” means responding to text entry; no microphone is accessed. Uncheck **Animation demo** to use the live API after configuration. The preview toggle resets on page reload.

Ask Yello is in the header. A dismissible prompt appears once after the first meaningful scroll and opens the same chat panel. Demo controls include idle, listening, thinking, working, typing, waiting, blocked and done; reduced-motion preferences disable animation.

1. Copy `.env.example` to `.env` in `D:\ORG_YellostackWebsite`.
2. Set `OPENAI_API_KEY` to your OpenAI API key in that file. Do not put it in browser code or share it in chat.
3. Optional: change `OPENAI_CHAT_MODEL` (default `gpt-4.1-mini`).
4. Stop the existing preview with Ctrl+C and run `npm run dev` again. Open the URL printed in the terminal and select **Ask Yello**.

An API key with API billing is required; a ChatGPT subscription alone does not configure this integration.

The server exposes POST `/api/agent`. Vercel uses the included `api/agent.js` adapter automatically. Set `OPENAI_API_KEY` in Vercel's environment settings and redeploy. A static-only deployment elsewhere needs a separate API backend. Do not deploy `.env` as a public asset.

Run `node scripts/test-agent.mjs` for request/retrieval checks (mocked provider, no charges). Run `npm run build`, `npm run check`, and `npm run check:seo` for site verification.

The supplied YelloStackRAG folder is incomplete. Its configuration was left untouched. This assistant uses a new OpenAI-only retrieval implementation grounded in Yellostack's current organisation service content. See `research/agent-implementation.md` for inspection evidence and limitations.
