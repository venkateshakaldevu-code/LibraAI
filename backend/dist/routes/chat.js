"use strict";
/**
 * /api/v1/chat
 *
 * Primary:  IBM WatsonX AI (granite-13b-chat-v2)
 * Fallback: Built-in rule-based engine (always works, no external calls)
 *
 * The frontend receives the same response shape regardless of which engine
 * handled the request.  A `source` field indicates which was used.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("../store");
const auth_1 = require("../middleware/auth");
const watsonx_service_1 = require("../services/watsonx.service");
const ibm_1 = require("../config/ibm");
const router = (0, express_1.Router)();
// ─── Rule-based fallback engine ───────────────────────────────────────────────
function ruleBasedReply(msg, history, userId) {
    const q = msg.toLowerCase().trim();
    const user = userId ? store_1.store.findUser(userId) : null;
    const name = user?.name?.split(' ')[0] || 'there';
    // Greetings
    if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|greetings)/i.test(q)) {
        return `Hello ${name}! 👋 I'm LibraAI, your intelligent library assistant. I can help you:\n\n• 🔍 Find and recommend books\n• 😊 Suggest books by mood\n• 📄 Analyse your syllabus\n• 📅 Build study plans\n\nWhat are you looking for today?`;
    }
    // Thanks
    if (/thank|thanks|ty\b/i.test(q)) {
        return `You're welcome, ${name}! 😊 Happy reading! Is there anything else I can help you with?`;
    }
    // Help
    if (/\bhelp\b|what can you do|capabilities/i.test(q)) {
        return `Here's what I can do for you:\n\n**📚 Book Discovery**\n• "Recommend books for Machine Learning"\n• "Find books by Robert C. Martin"\n• "Show me beginner Python books"\n\n**😊 Mood-Based**\n• "I'm feeling stressed, what should I read?"\n• "Recommend motivational books"\n\n**🎓 Academic**\n• "Books for Operating Systems course"\n• "What are the best CS textbooks?"\n\n**📅 Planning**\n• "Help me build a study plan"\n\nJust ask naturally!`;
    }
    // Mood — stressed
    if (/stress|anxious|overwhelm/i.test(q)) {
        const books = store_1.store.books.filter(b => b.category === 'Self-Help').slice(0, 3);
        return `I understand you're feeling stressed. 💙 Here are some calming reads:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author} ⭐ ${b.rating}`).join('\n')}\n\n*Atomic Habits* is especially great — it helps build positive routines. Would you like to reserve any of these?`;
    }
    // Mood — motivated
    if (/motivat|inspire|energi/i.test(q)) {
        const books = store_1.store.books.filter(b => b.tags.some(t => ['habits', 'productivity', 'motivation'].includes(t))).slice(0, 3);
        return `Here are some powerful motivational reads 🔥:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author} ⭐ ${b.rating}`).join('\n')}\n\nWant me to check availability?`;
    }
    // Mood — happy
    if (/happy|joy|celebrat/i.test(q)) {
        const books = store_1.store.books.filter(b => b.isFeatured).slice(0, 3);
        return `That's wonderful! 🎉 Here are some great reads to keep the energy going:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author} ⭐ ${b.rating}`).join('\n')}`;
    }
    // Mood — sad
    if (/sad|depress|down|low/i.test(q)) {
        const books = store_1.store.books.filter(b => b.category === 'Self-Help').slice(0, 3);
        return `I'm sorry to hear that. 💙 These books might help:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author} ⭐ ${b.rating}`).join('\n')}`;
    }
    // ML / AI
    if (/machine.learn|deep.learn|neural|tensorflow|pytorch|data.scien/i.test(q)) {
        const books = store_1.store.books.filter(b => b.category === 'Machine Learning' || b.tags.some(t => ['AI', 'deep-learning', 'neural-networks'].includes(t))).slice(0, 4);
        return `Top ML/AI books 🤖:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author}\n   📊 ${b.difficulty} | ⭐ ${b.rating} | ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n\n')}\n\nWould you like more details?`;
    }
    // Java
    if (/\bjava\b/i.test(q)) {
        const books = store_1.store.books.filter(b => b.tags.includes('java') || b.title.toLowerCase().includes('java')).slice(0, 3);
        if (books.length)
            return `Java books in our library 📘:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author}\n   🎯 ${b.difficulty} | ⭐ ${b.rating} | ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n\n')}`;
        return `We don't have many Java books right now, but **Head First Java** by Kathy Sierra is excellent for beginners!`;
    }
    // Python
    if (/\bpython\b/i.test(q)) {
        const books = store_1.store.books.filter(b => b.tags.includes('python') || b.title.toLowerCase().includes('python')).slice(0, 3);
        if (books.length)
            return `Python books 🐍:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author}\n   🎯 ${b.difficulty} | ⭐ ${b.rating} | ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n\n')}`;
    }
    // Algorithms
    if (/algorithm|data.struct|clrs|leetcode/i.test(q)) {
        const books = store_1.store.books.filter(b => b.category === 'Computer Science' || b.tags.some(t => ['algorithms', 'data-structures'].includes(t))).slice(0, 3);
        return `Algorithms & data structures 🧠:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author}\n   🎯 ${b.difficulty} | ⭐ ${b.rating} | ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n\n')}`;
    }
    // System design
    if (/system.design|architect|scalab|distribut/i.test(q)) {
        const books = store_1.store.books.filter(b => b.tags.some(t => ['system-design', 'architecture', 'distributed-systems', 'scalability'].includes(t))).slice(0, 3);
        return `Top system design books 🏗️:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author}\n   🎯 ${b.difficulty} | ⭐ ${b.rating} | ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n\n')}`;
    }
    // OS
    if (/operat.*system|os\b|kernel|process|thread/i.test(q)) {
        const books = store_1.store.books.filter(b => b.category === 'Operating Systems').slice(0, 3);
        return `OS textbooks 🖥️:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author}\n   🎯 ${b.difficulty} | ⭐ ${b.rating} | ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n\n')}`;
    }
    // Self-help
    if (/self.help|habit|productiv|mindset|personal.dev/i.test(q)) {
        const books = store_1.store.books.filter(b => b.category === 'Self-Help').slice(0, 4);
        return `Top self-help books 🌱:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** by ${b.author} ⭐ ${b.rating}`).join('\n')}\n\n**Atomic Habits** is a life-changer!`;
    }
    // Author — Robert C. Martin
    if (/martin|uncle.bob/i.test(q)) {
        const books = store_1.store.books.filter(b => b.author.toLowerCase().includes('martin')).slice(0, 3);
        return `Books by Robert C. Martin 📚:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** — ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n')}`;
    }
    // Availability
    if (/available|borrow|reserve|checkout/i.test(q)) {
        const available = store_1.store.books.filter(b => b.availableCopies > 0);
        return `📊 Library availability:\n\n✅ **${available.length}** books available\n📚 **${store_1.store.books.length}** total books\n\nWould you like to search for a specific topic?`;
    }
    // Beginner
    if (/beginner|start|learn|new to|just start/i.test(q)) {
        const books = store_1.store.books.filter(b => b.difficulty === 'beginner').slice(0, 4);
        return `Great for beginners 🌟:\n\n${books.map((b, i) => `${i + 1}. **${b.title}** (${b.category})\n   by ${b.author} | ⭐ ${b.rating} | ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n\n')}`;
    }
    // Generic keyword search
    if (q.length > 3) {
        const keyword = q.replace(/recommend|suggest|find|show|books?\s+(for|about|on)|what.*read/gi, '').trim();
        const matched = store_1.store.books.filter(b => b.title.toLowerCase().includes(keyword) ||
            b.category.toLowerCase().includes(keyword) ||
            b.tags.some(t => keyword.includes(t) || t.includes(keyword))).slice(0, 4);
        if (matched.length > 0) {
            return `Here's what I found for "${msg}" 📚:\n\n${matched.map((b, i) => `${i + 1}. **${b.title}** by ${b.author}\n   🎯 ${b.difficulty} | ⭐ ${b.rating} | ${b.availableCopies > 0 ? '✅ Available' : '❌ Borrowed'}`).join('\n\n')}\n\nWant more details on any of these?`;
        }
    }
    // Fallback
    return `I'm not sure I understand that completely. 🤔 Could you rephrase?\n\nTry:\n• "Recommend books for Machine Learning"\n• "Find books by [author]"\n• "I'm feeling [mood], what should I read?"\n\nOr type **help** to see everything I can do!`;
}
// ─── POST /api/v1/chat ────────────────────────────────────────────────────────
router.post('/', auth_1.optionalAuth, async (req, res) => {
    const { message, history = [] } = req.body;
    if (!message?.trim()) {
        return res.status(400).json({ success: false, message: 'Message is required' });
    }
    const user = req.userId ? store_1.store.findUser(req.userId) : null;
    const userName = user?.name?.split(' ')[0];
    let reply = '';
    let source = 'rule-based';
    // ── Try WatsonX AI first ───────────────────────────────────────────────────
    if ((0, ibm_1.isIBMConfigured)()) {
        try {
            reply = await (0, watsonx_service_1.chat)(message, history, userName);
            source = 'watsonx-ai';
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            console.warn(`[WatsonX] Falling back to rule-based engine — ${msg}`);
            reply = ruleBasedReply(message, history, req.userId);
            source = 'rule-based-fallback';
        }
    }
    else {
        // WatsonX not configured — use rule-based engine
        reply = ruleBasedReply(message, history, req.userId);
        source = 'rule-based';
    }
    res.json({
        success: true,
        data: {
            reply,
            source,
            timestamp: new Date().toISOString(),
        },
    });
});
// ─── GET /api/v1/chat/status — health check for AI engine ────────────────────
router.get('/status', (_req, res) => {
    res.json({
        success: true,
        data: {
            watsonxConfigured: (0, ibm_1.isIBMConfigured)(),
            engine: (0, ibm_1.isIBMConfigured)() ? 'ibm-watsonx-ai' : 'rule-based',
            projectId: ibm_1.IBM_CONFIG.projectId ? `${ibm_1.IBM_CONFIG.projectId.substring(0, 8)}…` : null,
            serviceUrl: ibm_1.IBM_CONFIG.serviceUrl || null,
        },
    });
});
exports.default = router;
//# sourceMappingURL=chat.js.map