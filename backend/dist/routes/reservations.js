"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../store");
const errorHandler_1 = require("../middleware/errorHandler");
const auth_1 = require("../middleware/auth");
const uuid_1 = require("uuid");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
function withBook(r) {
    const book = store_1.store.findBook(r.bookId);
    return { ...r, book: book ? { id: book.id, title: book.title, author: book.author, coverImage: book.coverImage, shelfLocation: book.shelfLocation } : null };
}
// GET /reservations/my
router.get('/my', (req, res) => {
    const mine = store_1.store.reservations.filter(r => r.userId === req.userId).sort((a, b) => new Date(b.reservedAt).getTime() - new Date(a.reservedAt).getTime());
    res.json({ success: true, data: mine.map(withBook) });
});
// POST /reservations
router.post('/', (req, res) => {
    const { bookId } = req.body;
    const book = store_1.store.findBook(bookId);
    if (!book)
        throw new errorHandler_1.AppError('Book not found', 404);
    if (book.availableCopies < 1)
        throw new errorHandler_1.AppError('No copies available — join the waitlist!', 409);
    const existing = store_1.store.reservations.find(r => r.userId === req.userId && r.bookId === bookId && ['pending', 'active'].includes(r.status));
    if (existing)
        throw new errorHandler_1.AppError('You already have an active reservation for this book', 409);
    const due = new Date();
    due.setDate(due.getDate() + 14);
    const reservation = {
        id: (0, uuid_1.v4)(), userId: req.userId, bookId,
        status: 'active', reservedAt: new Date().toISOString(), dueDate: due.toISOString(),
    };
    store_1.store.reservations.push(reservation);
    book.availableCopies--;
    book.borrowedCopies++;
    if (book.availableCopies === 0)
        book.availability = 'borrowed';
    // Notification
    store_1.store.notifications.push({ id: (0, uuid_1.v4)(), userId: req.userId, type: 'reservation_confirmed', title: 'Reservation Confirmed ✅', message: `"${book.title}" has been reserved. Due: ${due.toLocaleDateString()}`, link: `/reservations`, isRead: false, createdAt: new Date().toISOString() });
    res.status(201).json({ success: true, data: withBook(reservation) });
});
// DELETE /reservations/:id  (cancel)
router.delete('/:id', (req, res) => {
    const idx = store_1.store.reservations.findIndex(r => r.id === req.params.id);
    if (idx === -1)
        throw new errorHandler_1.AppError('Reservation not found', 404);
    const res2 = store_1.store.reservations[idx];
    if (res2.userId !== req.userId && !['admin', 'librarian'].includes(req.userRole))
        throw new errorHandler_1.AppError('Forbidden', 403);
    if (!['pending', 'active'].includes(res2.status))
        throw new errorHandler_1.AppError('Cannot cancel this reservation', 400);
    store_1.store.reservations[idx].status = 'cancelled';
    const book = store_1.store.findBook(res2.bookId);
    if (book) {
        book.availableCopies++;
        book.borrowedCopies = Math.max(0, book.borrowedCopies - 1);
        if (book.availableCopies > 0)
            book.availability = 'available';
    }
    res.json({ success: true, message: 'Reservation cancelled' });
});
// POST /reservations/waitlist/:bookId
router.post('/waitlist/:bookId', (req, res) => {
    const book = store_1.store.findBook(req.params.bookId);
    if (!book)
        throw new errorHandler_1.AppError('Book not found', 404);
    store_1.store.notifications.push({ id: (0, uuid_1.v4)(), userId: req.userId, type: 'book_available', title: 'Added to Waitlist', message: `You're on the waitlist for "${book.title}". We'll notify you when it's available.`, isRead: false, createdAt: new Date().toISOString() });
    res.status(201).json({ success: true, data: { position: Math.floor(Math.random() * 5) + 1 } });
});
// GET /reservations  (admin/librarian)
router.get('/', (0, auth_1.requireRole)('admin', 'librarian'), (req, res) => {
    const page = parseInt(String(req.query.page || '1'));
    const limit = 20;
    const all = store_1.store.reservations.map(r => ({ ...withBook(r), user: store_1.store.findUser(r.userId) ? { name: store_1.store.findUser(r.userId).name, email: store_1.store.findUser(r.userId).email } : null }));
    res.json({ success: true, data: { data: all.slice((page - 1) * limit, page * limit), total: all.length, page, limit, totalPages: Math.ceil(all.length / limit) } });
});
exports.default = router;
//# sourceMappingURL=reservations.js.map