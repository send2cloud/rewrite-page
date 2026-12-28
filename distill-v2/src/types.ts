export interface Env {
    AI: Ai;
    /** Cloudflare Browser Rendering: a real browser for sites that refuse plain requests. */
    BROWSER: unknown;
    /** Optional worker secret. Without it the paid treg fallback is skipped. */
    TREG_TOKEN?: string;
    /** Workers AI model id, set in wrangler.jsonc so it can change without touching code. */
    AI_MODEL: string;
}

export type ErrorCode = 'URL_ERROR' | 'CONNECTION_ERROR' | 'CONTENT_ERROR' | 'AI_SERVICE_ERROR' | 'PROCESSING_ERROR';

export class AppError extends Error {
    constructor(message: string, readonly code: ErrorCode, readonly status = 500) {
        super(message);
    }
}

/** Minimal slice of the Workers AI binding this worker depends on. */
export interface Ai {
    run(model: string, input: unknown): Promise<unknown>;
    toMarkdown(file: { name: string; blob: Blob }): Promise<{ format?: string; data?: string; error?: string }>;
}
