import { AppError, Ai } from './types';
import { buildSystemPrompt } from './prompts';

/** Workers AI models answer in one of two shapes depending on the model family. */
interface AiTextResult {
    response?: string;
    choices?: { message?: { content?: string } }[];
}

/** Rewrites page content in the requested style using Workers AI. */
export async function rewriteContent(ai: Ai, model: string, content: string, style: string): Promise<string> {
    let result: AiTextResult;
    try {
        result = (await ai.run(model, {
            messages: [
                { role: 'system', content: buildSystemPrompt(style) },
                { role: 'user', content: `Content:\n\n${content}` },
            ],
        })) as AiTextResult;
    } catch (e) {
        throw new AppError(`AI service failed: ${(e as Error).message}`, 'AI_SERVICE_ERROR', 502);
    }
    const text = (result?.response ?? result?.choices?.[0]?.message?.content)?.trim();
    if (!text) throw new AppError('AI service returned an empty response', 'AI_SERVICE_ERROR', 502);
    return text;
}
