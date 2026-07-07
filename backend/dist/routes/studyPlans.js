"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../store");
const auth_1 = require("../middleware/auth");
const uuid_1 = require("uuid");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
// POST /study-plans/generate
router.post('/generate', (req, res) => {
    const { bookIds = [], startDate, endDate } = req.body;
    const books = store_1.store.books.filter(b => bookIds.includes(b.id));
    const start = new Date(startDate || Date.now());
    const end = new Date(endDate || Date.now() + 30 * 24 * 60 * 60 * 1000);
    const totalDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (24 * 60 * 60 * 1000)));
    const daysPerBook = Math.max(1, Math.floor(totalDays / Math.max(books.length, 1)));
    const schedule = books.map((book, idx) => ({
        week: idx + 1, book: book.title,
        pagesPerDay: Math.ceil(book.pages / daysPerBook),
        startDate: new Date(start.getTime() + idx * daysPerBook * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
        duration: `${daysPerBook} days`,
    }));
    res.status(201).json({ success: true, data: { id: (0, uuid_1.v4)(), schedule, totalDays, daysPerBook, books: books.map(b => ({ id: b.id, title: b.title, pages: b.pages })) } });
});
// GET /study-plans/my
router.get('/my', (req, res) => {
    res.json({ success: true, data: [] });
});
exports.default = router;
//# sourceMappingURL=studyPlans.js.map