import { AppError } from './types';

export interface RewriteRequest {
    url: string;
    style: string;
    wantsJson: boolean;
}

export const USAGE = 'Usage for GET: /<language-or-style>/<url>\nOr use POST with JSON { url, style }';

/** Turns whatever the user typed into an absolute http(s) URL. */
export function normalizeTargetUrl(raw: string): string {
    let value = (raw || '').trim().replace(/^(https?:\/\/)?localhost:8080\//, '');
    if (!value) throw new AppError('Missing url', 'URL_ERROR', 400);

    // Browsers and proxies collapse "https://" in a path to "https:/".
    value = value.replace(/^(https?):\/+/i, '$1://');
    if (!/^https?:\/\//i.test(value)) value = `https://${value}`;

    let parsed: URL;
    try {
        parsed = new URL(value);
    } catch {
        throw new AppError(`Invalid URL: ${raw}`, 'URL_ERROR', 400);
    }
    if (!parsed.hostname.includes('.')) throw new AppError(`Invalid URL: ${raw}`, 'URL_ERROR', 400);
    return parsed.toString();
}

/** Reads the target URL and style from either a JSON POST or a /<style>/<url> GET. */
export async function parseRewriteRequest(request: Request): Promise<RewriteRequest> {
    if (request.method === 'POST') {
        let body: { url?: string; style?: string };
        try {
            body = await request.json();
        } catch {
            throw new AppError('Invalid JSON', 'PROCESSING_ERROR', 400);
        }
        return { url: normalizeTargetUrl(body.url ?? ''), style: body.style || 'standard', wantsJson: true };
    }

    const { pathname, search } = new URL(request.url);
    const [first] = pathname.split('/').filter(Boolean);
    const rest = first ? pathname.substring(`/${first}/`.length) : '';
    if (!first || !rest) throw new AppError(`Invalid URL. ${USAGE}`, 'URL_ERROR', 400);

    return { url: normalizeTargetUrl(rest + search), style: decodeURIComponent(first), wantsJson: false };
}
