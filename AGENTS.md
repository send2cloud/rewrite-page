# Architecture rules

- `distill-v2/src` is split by responsibility: `request.ts` (parse input), `content/` (get readable page text), `prompts.ts` (style prompts), `rewriter.ts` (AI call), `index.ts` (HTTP shell only). Why: each part changes for a different reason.
- Page reading goes through the `PageSource` interface; add a new source as a new class and list it in `index.ts`, do not edit existing sources. Why: third-party readers come and go.
- Page sources run in order: direct fetch, markdown.new, Cloudflare Browser Rendering (`BROWSER` binding), Internet Archive, treg (`TREG_TOKEN` worker secret, paid, cost-capped per call). Cheap and fast first; slower workarounds only when a site blocks us. Why: shared proxies get rate-limited and the browser costs time.
- All HTML-to-markdown conversion goes through `HtmlConverter`; sources only fetch. Why: one cleanup pipeline for every source.
- The Workers AI model id is configuration (`vars.AI_MODEL` in `wrangler.jsonc`), never a code constant. Why: Cloudflare deprecates models.
- Deploys must keep existing worker secrets (`keep_bindings: ["secret_text"]` when uploading through the API). Why: `TREG_TOKEN` lives only in Cloudflare.
- POST errors return HTTP 200 with `{ error, errorCode }`; the web app reads errors from the body.
- Frontend behavior tests use Vitest with jsdom and Testing Library; mock external services, not page components. Why: verify the actual user journey without making live rewrite calls.
