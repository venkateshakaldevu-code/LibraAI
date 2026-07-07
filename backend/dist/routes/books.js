"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../store");
const errorHandler_1 = require("../middleware/errorHandler");
const auth_1 = require("../middleware/auth");
const uuid_1 = require("uuid");
const router = (0, express_1.Router)();
function searchScore(book, q) {
    const lower = q.toLowerCase();
    let score = 0;
    if (book.title.toLowerCase().includes(lower))
        score += 10;
    if (book.author.toLowerCase().includes(lower))
        score += 8;
    if (book.category.toLowerCase().includes(lower))
        score += 6;
    if (book.description.toLowerCase().includes(lower))
        score += 3;
    if (book.tags.some(t => t.toLowerCase().includes(lower)))
        score += 5;
    return score;
}
// GET /books
router.get('/', auth_1.optionalAuth, (req, res) => {
    const page = parseInt(String(req.query.page || '1'));
    const limit = Math.min(parseInt(String(req.query.limit || '20')), 100);
    const category = req.query.category;
    const sortBy = String(req.query.sortBy || 'relevance');
    let books = [...store_1.store.books];
    if (category)
        books = books.filter(b => b.category.toLowerCase() === category.toLowerCase());
    switch (sortBy) {
        case 'rating':
            books.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            books.sort((a, b) => b.publishedYear - a.publishedYear);
            break;
        case 'title':
            books.sort((a, b) => a.title.localeCompare(b.title));
            break;
        default: books.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0) || b.rating - a.rating);
    }
    const total = books.length;
    const data = books.slice((page - 1) * limit, page * limit);
    res.json({ success: true, data: { books: data, total, page, limit, totalPages: Math.ceil(total / limit) } });
});
// GET /books/search
router.get('/search', auth_1.optionalAuth, (req, res) => {
    const q = String(req.query.q || '');
    const category = req.query.category;
    const availability = req.query.availability;
    const difficulty = req.query.difficulty;
    const minRating = parseFloat(String(req.query.minRating || '0'));
    const page = parseInt(String(req.query.page || '1'));
    const limit = Math.min(parseInt(String(req.query.limit || '20')), 100);
    let books = [...store_1.store.books];
    if (q)
        books = books.filter(b => searchScore(b, q) > 0).sort((a, b) => searchScore(b, q) - searchScore(a, q));
    if (category)
        books = books.filter(b => b.category.toLowerCase() === category.toLowerCase());
    if (availability)
        books = books.filter(b => b.availability === availability);
    if (difficulty)
        books = books.filter(b => b.difficulty === difficulty);
    if (minRating)
        books = books.filter(b => b.rating >= minRating);
    const total = books.length;
    res.json({ success: true, data: { books: books.slice((page - 1) * limit, page * limit), total, page, limit, query: q, totalPages: Math.ceil(total / limit) } });
});
// POST /books/nlp-search  — AI intent-based search
router.post('/nlp-search', auth_1.optionalAuth, (req, res) => {
    const { query: nlpQ = '' } = req.body;
    const lower = nlpQ.toLowerCase();
    // Intent detection
    let intent = 'general';
    let filtered = [...store_1.store.books];
    if (/beginner|introduction|intro|basic|start/i.test(lower)) {
        intent = 'beginner';
        filtered = filtered.filter(b => b.difficulty === 'beginner' || b.tags.includes('beginner'));
    }
    else if (/machine.learning|deep.learning|neural|ai\b|artificial/i.test(lower)) {
        intent = 'subject:ml';
        filtered = filtered.filter(b => b.category === 'Machine Learning' || b.tags.some(t => /ml|ai|learning/.test(t)));
    }
    else if (/java\b/i.test(lower)) {
        intent = 'subject:java';
        filtered = filtered.filter(b => b.tags.includes('java') || b.title.toLowerCase().includes('java'));
    }
    else if (/python\b/i.test(lower)) {
        intent = 'subject:python';
        filtered = filtered.filter(b => b.tags.includes('python'));
    }
    else if (/algorithm|data.struct/i.test(lower)) {
        intent = 'subject:cs';
        filtered = filtered.filter(b => b.category === 'Computer Science' || b.tags.some(t => /algorithm|structure/.test(t)));
    }
    else if (/self.help|motivat|habit|productiv/i.test(lower)) {
        intent = 'mood:motivated';
        filtered = filtered.filter(b => b.category === 'Self-Help');
    }
    else if (/martin|uncle.bob/i.test(lower)) {
        intent = 'author';
        filtered = filtered.filter(b => b.author.toLowerCase().includes('martin'));
    }
    else if (/system.design|scalab/i.test(lower)) {
        intent = 'subject:sysdesign';
        filtered = filtered.filter(b => b.tags.some(t => /system|design|scalab/.test(t)));
    }
    else if (/os|operating/i.test(lower)) {
        intent = 'subject:os';
        filtered = filtered.filter(b => b.category === 'Operating Systems');
    }
    else {
        // General keyword fallback
        if (nlpQ.trim())
            filtered = filtered.filter(b => searchScore(b, nlpQ) > 0).sort((a, b) => searchScore(b, nlpQ) - searchScore(a, nlpQ));
    }
    if (!filtered.length)
        filtered = [...store_1.store.books].sort((a, b) => b.rating - a.rating).slice(0, 6);
    filtered = filtered.sort((a, b) => b.rating - a.rating).slice(0, 8);
    res.json({ success: true, data: { books: filtered, total: filtered.length, query: nlpQ, intent, page: 1, limit: 8 } });
});
// GET /books/trending
router.get('/trending', (_req, res) => res.json({ success: true, data: store_1.store.books.filter(b => b.isTrending).sort((a, b) => b.rating - a.rating) }));
router.get('/new-arrivals', (_req, res) => res.json({ success: true, data: store_1.store.books.filter(b => b.isNewArrival).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) }));
router.get('/featured', (_req, res) => res.json({ success: true, data: store_1.store.books.filter(b => b.isFeatured).sort((a, b) => b.rating - a.rating) }));
// GET /books/:id
router.get('/:id', auth_1.optionalAuth, (req, res) => {
    const book = store_1.store.findBook(req.params.id);
    if (!book)
        throw new errorHandler_1.AppError('Book not found', 404);
    res.json({ success: true, data: book });
});
// GET /books/:id/similar
router.get('/:id/similar', (req, res) => {
    const book = store_1.store.findBook(req.params.id);
    if (!book)
        throw new errorHandler_1.AppError('Book not found', 404);
    const similar = store_1.store.books.filter(b => b.id !== book.id && b.category === book.category).sort((a, b) => b.rating - a.rating).slice(0, 4);
    res.json({ success: true, data: similar });
});
// GET /books/:id/summary
router.get('/:id/summary', (req, res) => {
    const book = store_1.store.findBook(req.params.id);
    if (!book)
        throw new errorHandler_1.AppError('Book not found', 404);
    res.json({ success: true, data: {
            overview: book.description,
            mainConcepts: book.tags,
            difficultyLevel: book.difficulty,
            bestSuitedFor: [book.difficulty === 'beginner' ? 'Beginners' : book.difficulty === 'advanced' ? 'Experts' : 'Practitioners'],
            learningOutcomes: [`Master ${book.category} fundamentals`, `Apply ${book.tags[0] || 'core'} concepts`, 'Build real-world skills'],
            estimatedReadTime: `${Math.round(book.pages / 50)} hours`,
        } });
});
// POST /books  (admin/librarian)
router.post('/', auth_1.authenticateToken, (0, auth_1.requireRole)('admin', 'librarian'), (req, res) => {
    const { title, author, isbn, category } = req.body;
    if (!title || !author || !isbn || !category)
        throw new errorHandler_1.AppError('title, author, isbn, category required', 400);
    const book = {
        id: (0, uuid_1.v4)(), ...req.body,
        rating: 0, reviewCount: 0, availableCopies: req.body.totalCopies || 1,
        borrowedCopies: 0, reservedCopies: 0, availability: 'available',
        isFeatured: false, isNewArrival: true, isTrending: false,
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    };
    store_1.store.books.push(book);
    res.status(201).json({ success: true, data: book });
});
// PUT /books/:id
router.put('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)('admin', 'librarian'), (req, res) => {
    const idx = store_1.store.books.findIndex(b => b.id === req.params.id);
    if (idx === -1)
        throw new errorHandler_1.AppError('Book not found', 404);
    store_1.store.books[idx] = { ...store_1.store.books[idx], ...req.body, updatedAt: new Date().toISOString() };
    res.json({ success: true, data: store_1.store.books[idx] });
});
// DELETE /books/:id
router.delete('/:id', auth_1.authenticateToken, (0, auth_1.requireRole)('admin'), (req, res) => {
    const idx = store_1.store.books.findIndex(b => b.id === req.params.id);
    if (idx === -1)
        throw new errorHandler_1.AppError('Book not found', 404);
    store_1.store.books.splice(idx, 1);
    res.json({ success: true, message: 'Book deleted' });
});
exports.default = router;
//# sourceMappingURL=books.js.map