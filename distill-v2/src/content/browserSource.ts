import puppeteer from '@cloudflare/puppeteer';
import { AppError } from '../types';
import { HtmlConverter } from './converter';
import { BROWSER_HEADERS, MAX_HTML_CHARS, PageSource } from './sources';

const NAVIGATION_TIMEOUT_MS = 20_000;
const BLOCK_PAGE = /access denied|just a moment|verify you are human|attention required/i;

/** Opens the page in a real browser on Cloudflare, for sites that refuse plain requests. */
export class BrowserPageSource implements PageSource {
    readonly name = 'browser';

    constructor(private readonly binding: unknown, private readonly converter: HtmlConverter) {}

    async read(url: string): Promise<string> {
        const browser = await puppeteer.launch(this.binding as Parameters<typeof puppeteer.launch>[0]);
        try {
            const page = await browser.newPage();
            await page.setUserAgent(BROWSER_HEADERS['User-Agent']);
            const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: NAVIGATION_TIMEOUT_MS });
            const status = response?.status() ?? 0;
            const title = await page.title();
            if (status >= 400 || BLOCK_PAGE.test(title)) {
                throw new AppError(`The site blocked the browser too (status ${status})`, 'CONNECTION_ERROR', 502);
            }
            return this.converter.toReadable((await page.content()).slice(0, MAX_HTML_CHARS));
        } finally {
            await browser.close();
        }
    }
}
