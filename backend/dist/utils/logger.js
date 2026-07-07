"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const winston_1 = __importDefault(require("winston"));
const { combine, timestamp, colorize, printf } = winston_1.default.format;
const fmt = printf(({ level, message, timestamp: ts }) => `${ts} [${level}]: ${message}`);
exports.logger = winston_1.default.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: combine(timestamp({ format: 'HH:mm:ss' }), colorize(), fmt),
    transports: [new winston_1.default.transports.Console()],
});
//# sourceMappingURL=logger.js.map