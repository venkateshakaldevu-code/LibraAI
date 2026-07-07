"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pushNotification = void 0;
const express_1 = require("express");
const store_1 = require("../store");
const auth_1 = require("../middleware/auth");
const errorHandler_1 = require("../middleware/errorHandler");
const uuid_1 = require("uuid");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
// GET /notifications
router.get('/', (req, res) => {
    const notifs = store_1.store.notifications.filter(n => n.userId === req.userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 50);
    res.json({ success: true, data: notifs });
});
// PUT /notifications/:id/read
router.put('/:id/read', (req, res) => {
    const n = store_1.store.notifications.find(n => n.id === req.params.id && n.userId === req.userId);
    if (!n)
        throw new errorHandler_1.AppError('Not found', 404);
    n.isRead = true;
    res.json({ success: true });
});
// PUT /notifications/read-all
router.put('/read-all', (req, res) => {
    store_1.store.notifications.filter(n => n.userId === req.userId).forEach(n => n.isRead = true);
    res.json({ success: true, message: 'All read' });
});
// DELETE /notifications/:id
router.delete('/:id', (req, res) => {
    const idx = store_1.store.notifications.findIndex(n => n.id === req.params.id && n.userId === req.userId);
    if (idx === -1)
        throw new errorHandler_1.AppError('Not found', 404);
    store_1.store.notifications.splice(idx, 1);
    res.json({ success: true });
});
const pushNotification = (userId, type, title, message, link) => {
    store_1.store.notifications.push({ id: (0, uuid_1.v4)(), userId, type, title, message, link, isRead: false, createdAt: new Date().toISOString() });
};
exports.pushNotification = pushNotification;
exports.default = router;
//# sourceMappingURL=notifications.js.map