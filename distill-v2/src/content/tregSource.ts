import { AppError } from '../types';
import { HtmlConverter } from './converter';
import { PageSource } from './sources';

const ENDPOINT = 'https://treg.to/call/treg.web.extract';
const TIMEOUT_MS = 40_000;
/** Hard cap per page in USD, so one stubborn site can never run up a bill. */
const MAX_COST_USD = '0.01';

type TregPage = Record<string, unknown>;
interface TregResponse {
    output?: { pages?: TregPage[] };
    detail?: { error?: string; message?: string };
}

/** Paid last resort: treg routes the page through scraping vendors until one gets through. */
export class TregSource implements PageSource {
    readonly name = 'treg';

    constructor(private readonly token: string | undefined, private readonly converter: HtmlConverter) {}

    async read(url: string): Promise<string> {
        if (!this.token) throw new AppError('treg is not set up (no key)', 'CONNECTION_ERROR', 502);

        const response = await fetch(ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Treg-Token': this.token, 'X-Treg-Route-Max-Cost': MAX_COST_USD },
            body: JSON.stringify({ url }),
            signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        const body = (await response.json().catch(() => ({}))) as TregResponse;
        if (!response.ok) {
            throw new AppError(`treg failed (status ${response.status} ${body.detail?.error ?? ''})`.trim(), 'CONNECTION_ERROR', 502);
        }

        const page = body.output?.pages?.[0];
        if (!page) throw new AppError('treg found no readable page', 'CONNECTION_ERROR', 502);
        return this.readable(page);
    }

    /** Vendors name their fields differently; take ready-made text first, convert HTML otherwise. */
    private async readable(page: TregPage): Promise<string> {
        for (const key of ['markdown', 'content', 'text']) {
            const value = page[key];
            if (typeof value === 'string' && value.trim()) return value;
        }
        const html = page.html ?? page.raw_html;
        if (typeof html === 'string' && html.trim()) return this.converter.toReadable(html);
        throw new AppError('treg returned a page without readable text', 'CONTENT_ERROR', 502);
    }
}
