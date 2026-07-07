"use strict";
/**
 * IBM WatsonX AI Configuration
 * Credentials are read from environment variables (never hard-coded).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.isIBMConfigured = exports.IBM_CONFIG = void 0;
exports.IBM_CONFIG = {
    /** WatsonX project ID */
    projectId: process.env.IBM_PROJECT_ID || '',
    /** IAM API key for WatsonX */
    apiKey: process.env.IBM_API_KEY || '',
    /**
     * WatsonX inference endpoint.
     * The IBM Cloud Console URL (IBM_URL) is for the browser dashboard.
     * Actual API calls go to the regional ML endpoint (IBM_WATSONX_URL).
     */
    serviceUrl: process.env.IBM_WATSONX_URL || 'https://au-syd.ml.cloud.ibm.com',
    /** Default model — granite-13b-chat is optimised for conversational Q&A */
    model: process.env.IBM_MODEL_ID || 'ibm/granite-13b-chat-v2',
    /** Fallback model if primary is unavailable */
    fallbackModel: 'ibm/granite-3-8b-instruct',
    /** Generation parameters */
    params: {
        maxNewTokens: 512,
        minNewTokens: 1,
        temperature: 0.7,
        topP: 0.9,
        repetitionPenalty: 1.1,
    },
};
/** Returns true only when the required credentials are present */
const isIBMConfigured = () => Boolean(exports.IBM_CONFIG.projectId && exports.IBM_CONFIG.apiKey && exports.IBM_CONFIG.serviceUrl);
exports.isIBMConfigured = isIBMConfigured;
//# sourceMappingURL=ibm.js.map