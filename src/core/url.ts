export function normalizeUrl(rawUrl: string): string {
    const processedUrl = rawUrl.trim();

    if (!processedUrl) {
        throw new Error("URL is empty");
    }

    const hasProtocol = processedUrl.match(/^[a-zA-Z]+:\/\//);
    return hasProtocol ? processedUrl : `https://${processedUrl}`;
}

export function validateUrl(input: string): boolean {
    const trimmed = input.trim();
    if (!trimmed) return false;
    try {
        const urlToCheck = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
        new URL(urlToCheck);
        return true;
    } catch {
        return false;
    }
}

export function stripProtocol(url: string): string {
    return url.replace(/^https?:\/\//, '');
}
