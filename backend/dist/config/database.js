"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getClient = exports.query = void 0;
// Database module — not used in in-memory mode
// Kept for future PostgreSQL integration
const query = async (_text, _params) => ({ rows: [] });
exports.query = query;
const getClient = async () => ({ query: async () => ({ rows: [] }), release: () => { } });
exports.getClient = getClient;
exports.default = { query: exports.query };
//# sourceMappingURL=database.js.map