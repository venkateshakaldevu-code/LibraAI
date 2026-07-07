"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../store");
const errorHandler_1 = require("../middleware/errorHandler");
const auth_1 = require("../middleware/auth");
const uuid_1 = require("uuid");
const router = (0, express_1.Router)();
function withUser(r) {
    const user = store_1.store.findUser(r.userId);
    return { ...r, user: user ? { id: user.id, name: user.name, avatar: user.avatar, role: user.role } : { id: r.userId, name: 'Anonymous', avatar: '', role: 'student' } };
}
// GET /reviews/book/:bookId
router.get('/book/:bookId', auth_1.optionalAuth, (req, res) => {
    const reviews = store_1.store.reviews.filter(r => r.bookId === req.params.bookId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const withLiked = reviews.map(r => ({ ...withUser(r), isLiked: false }));
    res.json({ success: true, data: withLiked });
});
// POST /reviews
router.post('/', auth_1.authenticateToken, (req, res) => {
    const { bookId, rating, content } = req.body;
    if (!bookId || !rating || !content)
        throw new errorHandler_1.AppError('bookId, rating, and content required', 400);
    if (rating < 1 || rating > 5)
        throw new errorHandler_1.AppError('Rating must be 1–5', 400);
    if (content.trim().length < 5)
        throw new errorHandler_1.AppError('Review must be at least 5 characters', 400);
    if (store_1.store.reviews.find(r => r.userId === req.userId && r.bookId === bookId))
        throw new errorHandler_1.AppError('You have already reviewed this book', 409);
    const review = { id: (0, uuid_1.v4)(), userId: req.userId, bookId, rating: parseInt(rating), content: content.trim(), likes: 0, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    store_1.store.reviews.push(review);
    // Update book rating
    const bookReviews = store_1.store.reviews.filter(r => r.bookId === bookId);
    const book = store_1.store.findBook(bookId);
    if (book) {
        book.rating = Math.round((bookReviews.reduce((s, r) => s + r.rating, 0) / bookReviews.length) * 10) / 10;
        book.reviewCount = bookReviews.length;
    }
    res.status(201).json({ success: true, data: withUser(review) });
});
// PUT /reviews/:id
router.put('/:id', auth_1.authenticateToken, (req, res) => {
    const idx = store_1.store.reviews.findIndex(r => r.id === req.params.id);
    if (idx === -1)
        throw new errorHandler_1.AppError('Review not found', 404);
    if (store_1.store.reviews[idx].userId !== req.userId)
        throw new errorHandler_1.AppError('Forbidden', 403);
    if (req.body.rating)
        store_1.store.reviews[idx].rating = parseInt(req.body.rating);
    if (req.body.content)
        store_1.store.reviews[idx].content = req.body.content.trim();
    store_1.store.reviews[idx].updatedAt = new Date().toISOString();
    res.json({ success: true, data: withUser(store_1.store.reviews[idx]) });
});
// DELETE /reviews/:id
router.delete('/:id', auth_1.authenticateToken, (req, res) => {
    const idx = store_1.store.reviews.findIndex(r => r.id === req.params.id);
    if (idx === -1)
        throw new errorHandler_1.AppError('Review not found', 404);
    if (store_1.store.reviews[idx].userId !== req.userId && req.userRole !== 'admin')
        throw new errorHandler_1.AppError('Forbidden', 403);
    store_1.store.reviews.splice(idx, 1);
    res.json({ success: true, message: 'Review deleted' });
});
// POST /reviews/:id/like
router.post('/:id/like', auth_1.authenticateToken, (req, res) => {
    const rev = store_1.store.reviews.find(r => r.id === req.params.id);
    if (!rev)
        throw new errorHandler_1.AppError('Review not found', 404);
    rev.likes++;
    res.json({ success: true, data: { likes: rev.likes } });
});
exports.default = router;
//# sourceMappingURL=reviews.js.map