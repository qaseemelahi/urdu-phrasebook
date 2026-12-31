# Urdu phrasebook

Everyday Urdu phrases, with a chat that finds the right one for you. Built with Nuxt 4 and [TensorPass AI Connect](https://github.com/tensorpass/aiconnect).

The chat runs on the visitor's own AI account, or on TensorPass's free answers when the site has a key. It looks phrases up through one tool, `search_phrases`, which this app serves over MCP at `/api/mcp`.

## Run it

Needs Node 24.

```bash
npm install
npm run dev
```

`npm test` checks the phrase search and `npm run typecheck` checks the types.

## Add your site key

Create a key at https://plan.tensorpass.app/sites, copy `.env.example` to `.env` and put the key there.

Two things to know about keys in Nuxt:

- Nuxt only picks up `NUXT_PUBLIC_TENSORPASS_SITE_KEY` because `nuxt.config.ts` declares `runtimeConfig.public.tensorpassSiteKey`. Without that line the variable is ignored, with no warning.
- The built server doesn't read `.env`. Set the variable where the server runs:

```bash
npm run build
NUXT_PUBLIC_TENSORPASS_SITE_KEY=tpk_... node .output/server/index.mjs
```

## Where things are

- `server/utils/phrases.ts`: the phrases and the search
- `server/api/mcp.ts`: the MCP server the chat calls
- `app/app.vue`: the page and the chat

On the first question the browser console shows a 400 and a 405 from `/api/mcp`. Both are expected: the chat is checking which version of MCP the server speaks.
