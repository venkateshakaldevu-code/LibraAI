/**
 * /api/v1/chat
 *
 * Primary:  IBM WatsonX AI (granite-13b-chat-v2)
 * Fallback: Built-in rule-based engine (always works, no external calls)
 *
 * The frontend receives the same response shape regardless of which engine
 * handled the request.  A `source` field indicates which was used.
 */
declare const router: import("express-serve-static-core").Router;
export default router;
//# sourceMappingURL=chat.d.ts.map