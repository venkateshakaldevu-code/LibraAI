"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../store");
const errorHandler_1 = require("../middleware/errorHandler");
const auth_1 = require("../middleware/auth");
const uuid_1 = require("uuid");
const router = (0, express_1.Router)();
// Use token on all user routes
router.use(auth_1.authenticateToken);
// GET /users
router.get('/', (0, auth_1.requireRole)('admin'), (_req, res) => {
    const users = store_1.store.users.map(u => { const { passwordHash: _h, ...safe } = u; return safe; });
    res.json({ success: true, data: { data: users, total: users.length, page: 1, limit: 50, totalPages: 1 } });
});
// GET /users/:id
router.get('/:id', (req, res) => {
    const target = req.params.id === 'me' ? req.userId : req.params.id;
    if (target !== req.userId && req.userRole !== 'admin')
        throw new errorHandler_1.AppError('Forbidden', 403);
    const user = store_1.store.findUser(target);
    if (!user)
        throw new errorHandler_1.AppError('User not found', 404);
    const { passwordHash: _, ...safe } = user;
    res.json({ success: true, data: safe });
});
// PUT /users/profile
router.put('/profile', (req, res) => {
    const idx = store_1.store.users.findIndex(u => u.id === req.userId);
    if (idx === -1)
        throw new errorHandler_1.AppError('User not found', 404);
    const { passwordHash: _h, id: _id, email: _e, ...allowed } = req.body;
    store_1.store.users[idx] = { ...store_1.store.users[idx], ...allowed };
    const { passwordHash: _, ...safe } = store_1.store.users[idx];
    res.json({ success: true, data: safe });
});
// POST /users/avatar
router.post('/avatar', (req, res) => {
    const url = `/uploads/avatars/${(0, uuid_1.v4)()}.jpg`;
    const idx = store_1.store.users.findIndex(u => u.id === req.userId);
    if (idx !== -1)
        store_1.store.users[idx].avatar = url;
    res.json({ success: true, data: { url } });
});
// PUT /users/:id/role
router.put('/:id/role', (0, auth_1.requireRole)('admin'), (req, res) => {
    const idx = store_1.store.users.findIndex(u => u.id === req.params.id);
    if (idx === -1)
        throw new errorHandler_1.AppError('User not found', 404);
    store_1.store.users[idx].role = req.body.role;
    const { passwordHash: _, ...safe } = store_1.store.users[idx];
    res.json({ success: true, data: safe });
});
// DELETE /users/:id
router.delete('/:id', (0, auth_1.requireRole)('admin'), (req, res) => {
    const idx = store_1.store.users.findIndex(u => u.id === req.params.id);
    if (idx === -1)
        throw new errorHandler_1.AppError('User not found', 404);
    store_1.store.users.splice(idx, 1);
    res.json({ success: true, message: 'User deleted' });
});
exports.default = router;
//# sourceMappingURL=users.js.map