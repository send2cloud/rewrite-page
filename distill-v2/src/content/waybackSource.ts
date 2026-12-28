import { AppError } from '../types';
import { HtmlConverter } from './converter';
import { MAX_HTML_CHARS, PageSource, TIMEOUT_MS } from './sources';

/** Reads the Internet Archive's latest saved copy of the page. May be older than the live page. */
export class WaybackSource implements PageSource {
    readonly name = 'archive.org';

    constructor(private readonly converter: HtmlConverter) {}

    async read(url: string): Promise<string> {
        // "2id_" = newest snapshot, original HTML without the archive's toolbar.
        const response = await fetch(`https://web.archive.org/web/2id_/${url}`, { redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
        if (!response.ok) throw new AppError(`No archived copy available (status ${response.status})`, 'CONNECTION_ERROR', 502);
        return this.converter.toReadable((await response.text()).slice(0, MAX_HTML_CHARS));
    }
}
