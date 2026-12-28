import { AppError, Env } from './types';
import { parseRewriteRequest, USAGE } from './request';
import { readPage } from './content/reader';
import { HtmlConverter } from './content/converter';
import { DirectPageSource, MarkdownNewSource } from './content/sources';
import { BrowserPageSource } from './content/browserSource';
import { WaybackSource } from './content/waybackSource';
import { TregSource } from './content/tregSource';
import { rewriteContent } from './rewriter';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
};

const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
const text = (body: string, status = 200) =>
    new Response(body, { status, headers: { ...corsHeaders, 'Content-Type': 'text/plain;charset=UTF-8' } });

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
        if (request.method === 'GET' && new URL(request.url).pathname === '/') return text(USAGE);

        const wantsJson = request.method === 'POST';
        try {
            const { url, style } = await parseRewriteRequest(request);
            const converter = new HtmlConverter(env.AI);
            // Tried in order: fastest and cheapest first, slower workarounds only when a site blocks us.
            const sources = [
                new DirectPageSource(converter),
                new MarkdownNewSource(),
                new BrowserPageSource(env.BROWSER, converter),
                new WaybackSource(converter),
                new TregSource(env.TREG_TOKEN, converter),
            ];
            const originalContent = await readPage(url, sources);
            const summary = await rewriteContent(env.AI, env.AI_MODEL, originalContent, style);
            return wantsJson ? json({ originalContent, summary }) : text(summary);
        } catch (e) {
            const error = e instanceof AppError ? e : new AppError((e as Error).message || 'Unexpected error', 'PROCESSING_ERROR');
            // The web app reads errors from the JSON body, so POST always answers 200.
            return wantsJson ? json({ error: error.message, errorCode: error.code }) : text(`Error: ${error.message}`, error.status);
        }
    },
};
