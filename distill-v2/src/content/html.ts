const NOISE = 'script, style, noscript, template, svg, iframe, form, nav, footer, aside, [role="navigation"], [role="menu"], [aria-hidden="true"], [class*="dropdown"], [class*="interlanguage"], button, dialog';
const BLOCKS = 'p, div, li, br, tr, h1, h2, h3, h4, h5, h6, blockquote, section, article';

/** Removes page chrome (menus, scripts, footers) so only readable content is converted. */
export async function stripNoise(html: string): Promise<string> {
    const rewriter = new HTMLRewriter().on(NOISE, { element: (el) => { el.remove(); } });
    return rewriter.transform(new Response(html)).text();
}

/** Keeps only the page's main story when the site marks it up (<main> or <article>). */
export function pickMainContent(html: string): string {
    for (const tag of ['main', 'article']) {
        const start = html.search(new RegExp(`<${tag}[\\s>]`, 'i'));
        const end = html.toLowerCase().lastIndexOf(`</${tag}>`);
        if (start === -1) continue;
        // A missing closing tag means the page was cut off; keep everything after the opening tag.
        return `<html><body>${html.slice(start, end > start ? end + tag.length + 3 : undefined)}</body></html>`;
    }
    return html;
}

/** Last-resort conversion: readable plain text, one block per line. */
export async function htmlToText(html: string): Promise<string> {
    let out = '';
    const rewriter = new HTMLRewriter()
        .on(BLOCKS, { element: () => { out += '\n'; } })
        .on('body', { text: (chunk) => { out += chunk.text; } });
    await rewriter.transform(new Response(html)).text();
    return decodeEntities(out).replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decodeEntities(text: string): string {
    return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
        if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? match;
        const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
        return Number.isFinite(point) && point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : match;
    });
}
