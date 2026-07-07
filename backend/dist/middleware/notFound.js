"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = void 0;
const express_1 = require("express");
const router = (0, express_1.Router)();
const notFound = (_req, res) => res.status(404).json({ success: false, message: 'Route not found' });
exports.notFound = notFound;
router.use(exports.notFound);
exports.default = router;
//# sourceMappingURL=notFound.js.map