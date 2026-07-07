"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../store");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// GET /analytics/admin
router.get('/admin', (0, auth_1.requireRole)('admin'), (_req, res) => {
    const totalBooks = store_1.store.books.length;
    const totalUsers = store_1.store.users.length;
    const activeBorrows = store_1.store.reservations.filter(r => r.status === 'active').length;
    const totalReviews = store_1.store.reviews.length;
    const overdue = store_1.store.reservations.filter(r => r.status === 'active' && new Date(r.dueDate) < new Date()).length;
    const catCounts = {};
    store_1.store.books.forEach(b => { catCounts[b.category] = (catCounts[b.category] || 0) + 1; });
    const popularCategories = Object.entries(catCounts).map(([category, count]) => ({ category, count })).sort((a, b) => b.count - a.count);
    const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
    const borrowTrends = months.map((month, i) => ({ month, count: 280 + i * 40 + Math.floor(Math.random() * 60) }));
    const userGrowth = months.map((month, i) => ({ month, count: 900 + i * 200 + Math.floor(Math.random() * 100) }));
    const topBooks = [...store_1.store.books].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 5);
    res.json({ success: true, data: { totalBooks, totalUsers, totalReservations: activeBorrows, totalReviews, activeBorrows, overdueBooks: overdue, popularCategories, borrowTrends, userGrowth, topBooks } });
});
// GET /analytics/librarian
router.get('/librarian', (0, auth_1.requireRole)('admin', 'librarian'), (_req, res) => {
    const totalBorrowed = store_1.store.reservations.filter(r => r.status === 'active').length;
    const overdueCount = store_1.store.reservations.filter(r => r.status === 'active' && new Date(r.dueDate) < new Date()).length;
    const pendingApprovals = store_1.store.reservations.filter(r => r.status === 'pending').length;
    const popularBooks = [...store_1.store.books].sort((a, b) => b.borrowedCopies - a.borrowedCopies).slice(0, 10).map(b => ({ title: b.title, author: b.author, borrowedCopies: b.borrowedCopies, totalCopies: b.totalCopies }));
    res.json({ success: true, data: { totalBorrowed, overdueCount, pendingApprovals, popularBooks } });
});
exports.default = router;
//# sourceMappingURL=analytics.js.map