"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("express-async-errors");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const store_1 = require("./store");
dotenv_1.default.config();
// Routes
const auth_1 = __importDefault(require("./routes/auth"));
const books_1 = __importDefault(require("./routes/books"));
const users_1 = __importDefault(require("./routes/users"));
const reservations_1 = __importDefault(require("./routes/reservations"));
const reviews_1 = __importDefault(require("./routes/reviews"));
const notifications_1 = __importDefault(require("./routes/notifications"));
const recommendations_1 = __importDefault(require("./routes/recommendations"));
const analytics_1 = __importDefault(require("./routes/analytics"));
const studyPlans_1 = __importDefault(require("./routes/studyPlans"));
const chat_1 = __importDefault(require("./routes/chat"));
const errorHandler_1 = require("./middleware/errorHandler");
const notFound_1 = require("./middleware/notFound");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// ─── Security / parsing ────────────────────────────────────────────────────────
app.use((0, helmet_1.default)({ crossOriginEmbedderPolicy: false, contentSecurityPolicy: false }));
app.use((0, cors_1.default)({
    origin: [process.env.FRONTEND_URL || 'http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
}));
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '../uploads')));
// ─── Health ────────────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ success: true, status: 'healthy', version: '1.0.0', mode: 'in-memory', timestamp: new Date().toISOString() }));
// ─── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/v1/auth', auth_1.default);
app.use('/api/v1/books', books_1.default);
app.use('/api/v1/users', users_1.default);
app.use('/api/v1/reservations', reservations_1.default);
app.use('/api/v1/reviews', reviews_1.default);
app.use('/api/v1/notifications', notifications_1.default);
app.use('/api/v1/recommendations', recommendations_1.default);
app.use('/api/v1/analytics', analytics_1.default);
app.use('/api/v1/study-plans', studyPlans_1.default);
app.use('/api/v1/chat', chat_1.default);
app.use(notFound_1.notFound);
app.use(errorHandler_1.errorHandler);
// ─── Boot ──────────────────────────────────────────────────────────────────────
store_1.store.seed().then(() => {
    app.listen(PORT, () => {
        console.log(`\n🚀 LibraAI API  →  http://localhost:${PORT}/api/v1`);
        console.log(`   Mode         →  in-memory (no database required)`);
        console.log(`   Health       →  http://localhost:${PORT}/health\n`);
    });
});
exports.default = app;
//# sourceMappingURL=server.js.map