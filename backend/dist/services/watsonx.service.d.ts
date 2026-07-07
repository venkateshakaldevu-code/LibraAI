/**
 * IBM WatsonX AI Service
 *
 * Wraps @ibm-cloud/watsonx-ai to provide:
 *  - chat()          → conversational library assistant replies
 *  - summariseBook() → AI-generated book summaries
 *  - enrichReason()  → AI-generated recommendation rationale
 *
 * All methods fall back gracefully when WatsonX is unreachable.
 */
import { Book } from '../store';
/**
 * chat() — Send a user message to WatsonX and get a library assistant reply.
 * @param userMessage  The user's latest message
 * @param history      Previous turns [[user, assistant], ...]
 * @param userName     Optional user name for personalisation
 */
export declare function chat(userMessage: string, history?: Array<{
    role: 'user' | 'assistant';
    content: string;
}>, userName?: string): Promise<string>;
/**
 * summariseBook() — Generate a concise AI summary for a book.
 */
export declare function summariseBook(book: Book): Promise<string>;
/**
 * enrichReason() — AI-generated explanation of why a book fits a user's needs.
 */
export declare function enrichReason(book: Book, context: string): Promise<string>;
//# sourceMappingURL=watsonx.service.d.ts.map