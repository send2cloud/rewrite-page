import { Ai } from '../types';
import { htmlToText, pickMainContent, stripNoise } from './html';

/** Turns a raw HTML page into readable markdown (or plain text if conversion is unavailable). */
export class HtmlConverter {
    constructor(private readonly ai: Ai) {}

    async toReadable(rawHtml: string): Promise<string> {
        const html = pickMainContent(await stripNoise(rawHtml));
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
