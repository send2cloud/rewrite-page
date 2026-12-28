# Architecture rules

- `distill-v2/src` is split by responsibility: `request.ts` (parse input), `content/` (get readable page text), `prompts.ts` (style prompts), `rewriter.ts` (AI call), `index.ts` (HTTP shell only). Why: each part changes for a different reason.
- Page reading goes through the `PageSource` interface; add a new source as a new class and list it in `index.ts`, do not edit existing sources. Why: third-party readers come and go.
- The worker fetches pages directly first; third-party readers are fallbacks only. Why: shared proxies get rate-limited.
- The Workers AI model id is configuration (`vars.AI_MODEL` in `wrangler.jsonc`), never a code constant. Why: Cloudflare deprecates models.
- POST errors return HTTP 200 with `{ error, errorCode }`; the web app reads errors from the body.
