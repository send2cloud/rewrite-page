# Distll V2: Cloudflare Workers Edition

This branch introduces a brand new backend implementation using **Cloudflare Workers** and **Workers AI**, replacing the deprecated Supabase Edge Functions approach.

## Key Improvements in V2

1. **Native page fetching (no middleman)**
   - The worker fetches the target page itself, strips menus/scripts with `HTMLRewriter`, and converts it with `env.AI.toMarkdown()`.
   - If a site refuses, the worker tries in order: `markdown.new`, a real browser via Cloudflare Browser Rendering (`BROWSER` binding), then the Internet Archive's latest copy, then treg (paid, only if the `TREG_TOKEN` secret is set on the worker).
   - Sites with the strictest bot protection (e.g. Reuters, NYT, WSJ) still refuse all four and return a clear error.

2. **Cloudflare Workers AI Model**
   - The model id lives in `wrangler.jsonc` (`vars.AI_MODEL`), so it can be swapped without code changes when Cloudflare retires a model.

3. **Dynamic Styling Modifiers**
   - The LLM System Prompt now contains a precise state machine (`switch` statement) that intercepts specific styles:
     - `/eli5/` -> Explains the concept simply for a 5-year-old.
     - `/joke/` -> Re-writes the facts as sarcastic comedy.
     - `/simple/`, `/bullets/`, `/tweet/`, `/concise/` are natively configured.
     - `/<Language Context>/` -> Natively translates the generated summary content to the passed modifier (e.g. `tamil`, `spanish`).

4. **Fault Tolerance & Parsing fixes**
   - Upgraded URL Parsing logic so if users accidentally include `localhost:8080` in the URL they typed into their search bar, the worker elegantly cleans it.
   - Both POST (from React UI) and GET (from direct CURLs / Browser usage) routes exist mapped together correctly natively.

## Running It Locally
You need two processes running simultaneously for local development:
1. `npm run dev` inside `distill-v2` runs the backend local Miniflare worker proxy on port `8787` (`npx wrangler dev`).
2. `npm run dev` in the root runs the Vite React UI on port `8080`.

Example Test:
`curl http://localhost:8787/tamil/https://www.bbc.com/sport/articles/cn9e1elzjdzo`
