import { AppError, Ai } from '../types';
import { htmlToText, pickMainContent, stripNoise } from './html';

/** Anything that can turn a web address into readable markdown/text. */
export interface PageSource {
    readonly name: string;
    read(url: string): Promise<string>;
}

const MAX_HTML_CHARS = 5_000_000;
const TIMEOUT_MS = 15_000;
const BROWSER_HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
    'Accept': 'text/markdown, text/html;q=0.9, text/plain;q=0.8, */*;q=0.1',
    'Accept-Language': 'en-US,en;q=0.9',
};

/** Fetches the page ourselves and converts it on Cloudflare — no third-party middleman. */
export class DirectPageSource implements PageSource {
    readonly name = 'direct';

    constructor(private readonly ai: Ai) {}

    async read(url: string): Promise<string> {
        const response = await fetch(url, { headers: BROWSER_HEADERS, redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (response.status === 404 || response.status === 410) throw new AppError('That page does not exist (404)', 'URL_ERROR', 404);
        if (!response.ok) throw new AppError(`The site refused the request (status ${response.status})`, 'CONNECTION_ERROR', 502);

        const type = (response.headers.get('content-type') || '').toLowerCase();
        const body = (await response.text()).slice(0, MAX_HTML_CHARS);
        if (type.includes('markdown') || type.includes('text/plain')) return body;
        if (!type.includes('html')) throw new AppError(`Unsupported content type: ${type || 'unknown'}`, 'CONTENT_ERROR', 415);

        const html = pickMainContent(await stripNoise(body));
        try {
            const result = await this.ai.toMarkdown({ name: 'page.html', blob: new Blob([html], { type: 'text/html' }) });
            if (result.format !== 'error' && result.data?.trim()) return result.data;
            console.warn('toMarkdown returned nothing usable:', result.error);
        } catch (e) {
            console.warn('toMarkdown failed, using plain text:', (e as Error).message);
        }
        return htmlToText(html);
    }
}

/** Backup reader for sites that block direct requests. Shared and rate-limited, so never first. */
export class MarkdownNewSource implements PageSource {
    readonly name = 'markdown.new';

    async read(url: string): Promise<string> {
        const response = await fetch('https://markdown.new/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'text/markdown' },
            body: JSON.stringify({ url }),
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (!response.ok) throw new AppError(`Backup reader failed (status ${response.status})`, 'CONNECTION_ERROR', 502);
        const body = await response.text();
        if (!(response.headers.get('content-type') || '').includes('json')) return body;
        const parsed = JSON.parse(body) as { success?: boolean; content?: string; error?: string };
        if (!parsed.success || !parsed.content) throw new AppError(`Backup reader failed (${parsed.error || 'no content'})`, 'CONNECTION_ERROR', 502);
        return parsed.content;
    }
}
