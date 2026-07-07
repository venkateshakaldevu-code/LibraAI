"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.optionalAuth = exports.requireRole = exports.authenticateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const store_1 = require("../store");
const authenticateToken = (req, res, next) => {
    const token = req.headers.authorization?.startsWith('Bearer ')
        ? req.headers.authorization.slice(7) : null;
    if (!token)
        return res.status(401).json({ success: false, message: 'Access token required' });
    try {
        const d = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'libra-secret');
        const user = store_1.store.findUser(d.userId);
        if (!user || !user.isActive)
            return res.status(401).json({ success: false, message: 'User not found' });
        req.userId = d.userId;
        req.userRole = d.role;
        next();
    }
    catch {
        return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
};
exports.authenticateToken = authenticateToken;
const requireRole = (...roles) => (req, res, next) => {
    if (!req.userRole || !roles.includes(req.userRole))
        return res.status(403).json({ success: false, message: 'Insufficient permissions' });
    next();
};
exports.requireRole = requireRole;
const optionalAuth = (req, _res, next) => {
    try {
        const token = req.headers.authorization?.slice(7);
        if (token) {
            const d = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'libra-secret');
            req.userId = d.userId;
            req.userRole = d.role;
        }
    }
    catch { /* continue */ }
    next();
};
exports.optionalAuth = optionalAuth;
//# sourceMappingURL=auth.js.map