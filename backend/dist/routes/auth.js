"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const uuid_1 = require("uuid");
const store_1 = require("../store");
const errorHandler_1 = require("../middleware/errorHandler");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const SECRET = () => process.env.JWT_SECRET || 'libra-secret';
const REFRESH = () => process.env.JWT_REFRESH_SECRET || 'libra-refresh';
const EXPIRES = () => process.env.JWT_EXPIRES_IN || '7d';
function tokens(userId, role) {
    const token = jsonwebtoken_1.default.sign({ userId, role }, SECRET(), { expiresIn: EXPIRES() });
    const refreshToken = jsonwebtoken_1.default.sign({ userId, role }, REFRESH(), { expiresIn: '30d' });
    return { token, refreshToken };
}
function safeUser(u) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash: _, ...safe } = u;
    return safe;
}
// POST /auth/register
router.post('/register', async (req, res) => {
    const { name, email, password, role = 'student', department = '', institution = '' } = req.body;
    if (!name || !email || !password)
        throw new errorHandler_1.AppError('name, email and password are required', 400);
    if (store_1.store.findUserByEmail(email))
        throw new errorHandler_1.AppError('Email already registered', 409);
    const hash = await bcryptjs_1.default.hash(password, parseInt(process.env.BCRYPT_SALT_ROUNDS || '10'));
    const user = {
        id: (0, uuid_1.v4)(), name, email: email.toLowerCase(), passwordHash: hash,
        role: role || 'student', avatar: '', bio: '', phone: '',
        department: department || '', institution: institution || '', semester: 1,
        interests: [], favoriteGenres: [],
        isVerified: false, isActive: true, joinedAt: new Date().toISOString(),
    };
    store_1.store.users.push(user);
    // Welcome notification
    store_1.store.notifications.push({
        id: (0, uuid_1.v4)(), userId: user.id, type: 'system',
        title: 'Welcome to LibraAI! 🎉',
        message: `Hi ${name}! Explore thousands of books and get AI-powered recommendations.`,
        isRead: false, createdAt: new Date().toISOString(),
    });
    const { token, refreshToken } = tokens(user.id, user.role);
    res.status(201).json({ success: true, data: { user: safeUser(user), token, refreshToken } });
});
// POST /auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password)
        throw new errorHandler_1.AppError('Email and password required', 400);
    const user = store_1.store.findUserByEmail(email);
    if (!user)
        throw new errorHandler_1.AppError('Invalid email or password', 401);
    if (!user.isActive)
        throw new errorHandler_1.AppError('Account is deactivated', 403);
    const valid = await bcryptjs_1.default.compare(password, user.passwordHash);
    if (!valid)
        throw new errorHandler_1.AppError('Invalid email or password', 401);
    const { token, refreshToken } = tokens(user.id, user.role);
    res.json({ success: true, data: { user: safeUser(user), token, refreshToken } });
});
// GET /auth/me
router.get('/me', auth_1.authenticateToken, (req, res) => {
    const user = store_1.store.findUser(req.userId);
    if (!user)
        throw new errorHandler_1.AppError('User not found', 404);
    res.json({ success: true, data: safeUser(user) });
});
// POST /auth/refresh
router.post('/refresh', (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken)
        throw new errorHandler_1.AppError('Refresh token required', 400);
    try {
        const d = jsonwebtoken_1.default.verify(refreshToken, REFRESH());
        const { token, refreshToken: newR } = tokens(d.userId, d.role);
        res.json({ success: true, data: { token, refreshToken: newR } });
    }
    catch {
        throw new errorHandler_1.AppError('Invalid refresh token', 401);
    }
});
// POST /auth/logout
router.post('/logout', (req, res) => {
    res.json({ success: true, message: 'Logged out' });
});
// POST /auth/forgot-password  (mock — just returns success)
router.post('/forgot-password', (req, res) => {
    res.json({ success: true, message: 'If that email exists, a reset link has been sent.' });
});
exports.default = router;
//# sourceMappingURL=auth.js.map