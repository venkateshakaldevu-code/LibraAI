// Database module — not used in in-memory mode
// Kept for future PostgreSQL integration
export const query = async (_text: string, _params?: unknown[]) => ({ rows: [] as Record<string,unknown>[] })
export const getClient = async () => ({ query: async () => ({ rows: [] }), release: () => {} })
export default { query }
