"use strict";
/**
 * /api/v1/recommendations
 *
 * Personalized, mood-based, subject-based, and syllabus recommendations.
 * When IBM WatsonX AI is configured, recommendation reasons are AI-enriched.
 * Falls back to static reasons if WatsonX is unavailable.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../store");
const auth_1 = require("../middleware/auth");
const watsonx_service_1 = require("../services/watsonx.service");
const ibm_1 = require("../config/ibm");
const router = (0, express_1.Router)();
// ─── Mood → tag mappings ──────────────────────────────────────────────────────
const MOOD_TAGS = {
    happy: ['motivation', 'self-improvement', 'habits'],
    motivated: ['productivity', 'habits', 'career', 'self-improvement'],
    curious: ['algorithms', 'AI', 'deep-learning', 'data-structures', 'cs-fundamentals'],
    stressed: ['habits', 'self-improvement', 'productivity'],
    relaxed: ['habits', 'motivation'],
    sad: ['self-improvement', 'motivation', 'inspiration'],
    excited: ['system-design', 'architecture', 'scalability', 'AI'],
    adventurous: ['distributed-systems', 'AI', 'cs-fundamentals', 'algorithms'],
};
// ─── Helpers ──────────────────────────────────────────────────────────────────
/** Safely enrich a reason string via WatsonX, returning static fallback on error */
async function safeEnrich(book, context, fallback) {
    if (!(0, ibm_1.isIBMConfigured)())
        return fallback;
    try {
        return await (0, watsonx_service_1.enrichReason)(book, context);
    }
    catch {
        return fallback;
    }
}
/** Map books to recommendation objects, optionally enriching reasons via AI */
async function mapWithReasons(books, contextFn, fallbackFn, useAI = false) {
    return Promise.all(books.map(async (book) => {
        const context = contextFn(book);
        const reason = useAI
            ? await safeEnrich(book, context, fallbackFn(book))
            : fallbackFn(book);
        return {
            book,
            reason,
            confidence: Math.round((0.75 + book.rating * 0.04) * 100) / 100,
            tags: book.tags.slice(0, 2),
        };
    }));
}
// ─── GET /recommendations/personalized ───────────────────────────────────────
router.get('/personalized', auth_1.optionalAuth, async (req, res) => {
    const user = req.userId ? store_1.store.findUser(req.userId) : null;
    let books = [...store_1.store.books];
    const deptMap = {
        'Computer Science': ['Computer Science', 'Software Engineering', 'Programming'],
        'Mathematics': ['Mathematics', 'Computer Science'],
        'Physics': ['Computer Science', 'Mathematics'],
    };
    let baseReason = 'Top-rated in the library';
    if (user?.department) {
        const cats = deptMap[user.department] || [];
        const deptBooks = books.filter(b => cats.includes(b.category));
        if (deptBooks.length >= 2) {
            books = deptBooks;
            baseReason = `Recommended for ${user.department} students`;
        }
    }
    const sorted = books.sort((a, b) => b.rating - a.rating).slice(0, 8);
    const context = user
        ? `${user.department || 'general'} student interested in ${(user.interests || []).join(', ') || 'reading'}`
        : 'a general reader';
    const recs = await mapWithReasons(sorted, (b) => `${b.category} book for ${context}`, () => baseReason, (0, ibm_1.isIBMConfigured)());
    res.json({ success: true, data: recs });
});
// ─── GET /recommendations/mood/:mood ─────────────────────────────────────────
router.get('/mood/:mood', auth_1.optionalAuth, async (req, res) => {
    const mood = req.params.mood.toLowerCase();
    const tags = MOOD_TAGS[mood] || ['self-improvement', 'habits'];
    let books = store_1.store.books
        .filter(b => b.tags.some(t => tags.includes(t)))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);
    if (books.length === 0) {
        books = store_1.store.books.sort((a, b) => b.rating - a.rating).slice(0, 4);
    }
    const recs = await mapWithReasons(books, (b) => `a reader feeling ${mood} who enjoys ${b.category}`, () => `Perfect for when you're feeling ${mood}`, (0, ibm_1.isIBMConfigured)());
    res.json({ success: true, data: recs });
});
// ─── GET /recommendations/subject/:subject ────────────────────────────────────
router.get('/subject/:subject', async (req, res) => {
    const sub = req.params.subject.toLowerCase();
    const books = store_1.store.books
        .filter(b => b.category.toLowerCase().includes(sub) ||
        b.tags.some(t => t.toLowerCase().includes(sub)) ||
        b.title.toLowerCase().includes(sub))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 8);
    const recs = await mapWithReasons(books, (b) => `a student studying ${req.params.subject}, considering ${b.category}`, () => `Highly relevant to ${req.params.subject}`, (0, ibm_1.isIBMConfigured)());
    res.json({ success: true, data: recs });
});
// ─── POST /recommendations/syllabus ──────────────────────────────────────────
router.post('/syllabus', async (_req, res) => {
    const subjects = ['Data Structures', 'Algorithms', 'Operating Systems', 'Computer Networks', 'Database Systems'];
    const books = store_1.store.books
        .filter(b => ['Computer Science', 'Software Engineering', 'Programming', 'Operating Systems'].includes(b.category))
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 9);
    const recs = await mapWithReasons(books, (b) => `a student whose syllabus covers ${subjects.join(', ')}, looking at ${b.category}`, () => 'Recommended for your syllabus', (0, ibm_1.isIBMConfigured)());
    res.json({ success: true, data: { subjects, books: recs } });
});
// ─── GET /recommendations/summary/:bookId ────────────────────────────────────
// AI-generated book summary (WatsonX) or static description fallback
router.get('/summary/:bookId', async (req, res) => {
    const book = store_1.store.findBook(req.params.bookId);
    if (!book) {
        return res.status(404).json({ success: false, message: 'Book not found' });
    }
    let summary = book.description;
    let source = 'description';
    if ((0, ibm_1.isIBMConfigured)()) {
        try {
            summary = await (0, watsonx_service_1.summariseBook)(book);
            source = 'watsonx-ai';
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            console.warn(`[WatsonX] Summary fallback — ${msg}`);
        }
    }
    res.json({
        success: true,
        data: {
            bookId: book.id,
            title: book.title,
            author: book.author,
            summary,
            difficulty: book.difficulty,
            bestSuitedFor: book.tags.join(', '),
            source,
        },
    });
});
exports.default = router;
//# sourceMappingURL=recommendations.js.map