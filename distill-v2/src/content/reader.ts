import { AppError } from '../types';
import { PageSource } from './sources';

const MIN_CHARS = 80;
export const MAX_CHARS = 15000;

/** Tries each source in order and returns the first readable page, trimmed to the model's budget. */
export async function readPage(url: string, sources: PageSource[]): Promise<string> {
    const failures: string[] = [];
    for (const source of sources) {
        try {
            const content = (await source.read(url)).trim();
            if (content.length >= MIN_CHARS) {
                return content.length > MAX_CHARS ? `${content.substring(0, MAX_CHARS)}... [Content truncated]` : content;
            }
            failures.push(`${source.name}: page had too little readable content`);
        } catch (e) {
            // A missing page is final: no other source can make it exist.
            if (e instanceof AppError && e.status === 404) throw e;
            failures.push(`${source.name}: ${(e as Error).message}`);
        }
    }
    console.error(`Could not read ${url}:`, failures.join(' | '));
    throw new AppError("This site blocks automated readers, so we couldn't fetch the page. Try a different link.", 'CONNECTION_ERROR', 502);
}
