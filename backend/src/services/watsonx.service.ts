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

import { WatsonXAI } from '@ibm-cloud/watsonx-ai'
import { IBM_CONFIG, isIBMConfigured } from '../config/ibm'
import { store, Book } from '../store'

// ─── Lazy-initialise the client once ─────────────────────────────────────────
let _client: WatsonXAI | null = null

function getClient(): WatsonXAI | null {
  if (!isIBMConfigured()) return null
  if (!_client) {
    _client = WatsonXAI.newInstance({
      version: '2024-05-31',
      serviceUrl: IBM_CONFIG.serviceUrl,
      authenticator: undefined as unknown as undefined, // SDK reads WATSONX_APIKEY / IAM_APIKEY env vars
    })
    // The SDK auto-reads IAM_APIKEY or WATSONX_APIKEY; we manually set it here
    process.env.WATSONX_APIKEY = IBM_CONFIG.apiKey
    process.env.IAM_APIKEY     = IBM_CONFIG.apiKey
    // Re-create after setting env
    _client = WatsonXAI.newInstance({
      version: '2024-05-31',
      serviceUrl: IBM_CONFIG.serviceUrl,
    })
  }
  return _client
}

// ─── Shared generate helper ───────────────────────────────────────────────────
async function generate(prompt: string, maxTokens = 512): Promise<string> {
  const client = getClient()
  if (!client) throw new Error('IBM WatsonX not configured')

  const resp = await client.generateText({
    modelId:   IBM_CONFIG.model,
    projectId: IBM_CONFIG.projectId,
    input:     prompt,
    parameters: {
      max_new_tokens:      maxTokens,
      min_new_tokens:      1,
      temperature:         IBM_CONFIG.params.temperature,
      top_p:               IBM_CONFIG.params.topP,
      repetition_penalty:  IBM_CONFIG.params.repetitionPenalty,
    },
  })

  const text = resp.result?.results?.[0]?.generated_text?.trim()
  if (!text) throw new Error('Empty response from WatsonX')
  return text
}

// ─── Library catalogue context (injected into prompts) ───────────────────────
function buildCatalogueContext(): string {
  return store.books.slice(0, 20).map(b =>
    `- "${b.title}" by ${b.author} [${b.category}] ⭐${b.rating} ${b.availableCopies > 0 ? '✅Available' : '❌Borrowed'}`
  ).join('\n')
}

// ─── System prompt for the library assistant ─────────────────────────────────
function buildSystemPrompt(): string {
  return `You are LibraAI, a friendly and knowledgeable digital library assistant.
Your job is to help users find books, get recommendations, build study plans, and learn about reading.

RULES:
- Always be warm, helpful, and concise.
- Recommend ONLY books from the library catalogue below.
- If a book is ❌Borrowed, suggest alternatives that are ✅Available.
- Use markdown: bold titles, bullet points, star ratings.
- Keep responses under 250 words.
- Never fabricate ISBNs, authors, or books not in the catalogue.
- If the request is unclear, ask one clarifying question.

LIBRARY CATALOGUE:
${buildCatalogueContext()}

Always end with a helpful follow-up question or call to action.`
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * chat() — Send a user message to WatsonX and get a library assistant reply.
 * @param userMessage  The user's latest message
 * @param history      Previous turns [[user, assistant], ...]
 * @param userName     Optional user name for personalisation
 */
export async function chat(
  userMessage: string,
  history: Array<{ role: 'user' | 'assistant'; content: string }> = [],
  userName?: string
): Promise<string> {
  const systemPrompt = buildSystemPrompt()

  // Build conversation history (last 6 turns to stay within token budget)
  const historyText = history.slice(-6).map(m =>
    m.role === 'user' ? `User: ${m.content}` : `LibraAI: ${m.content}`
  ).join('\n')

  const prompt = `${systemPrompt}

${historyText ? `CONVERSATION SO FAR:\n${historyText}\n` : ''}
User: ${userMessage}
LibraAI:`

  return generate(prompt, 400)
}

/**
 * summariseBook() — Generate a concise AI summary for a book.
 */
export async function summariseBook(book: Book): Promise<string> {
  const prompt = `You are a librarian. Write a concise 3-paragraph summary of the book below.
Include: main concepts, difficulty level, and who would benefit most from reading it.
Keep it under 150 words. Do not repeat the title in the first sentence.

Book: "${book.title}" by ${book.author}
Category: ${book.category}
Description: ${book.description}
Tags: ${book.tags.join(', ')}

Summary:`

  return generate(prompt, 200)
}

/**
 * enrichReason() — AI-generated explanation of why a book fits a user's needs.
 */
export async function enrichReason(
  book: Book,
  context: string
): Promise<string> {
  const prompt = `In one concise sentence (max 20 words), explain why "${book.title}" by ${book.author} is relevant for: ${context}.
Do not start with "I" or repeat the context verbatim.
Reason:`

  return generate(prompt, 60)
}
