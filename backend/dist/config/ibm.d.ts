/**
 * IBM WatsonX AI Configuration
 * Credentials are read from environment variables (never hard-coded).
 */
export declare const IBM_CONFIG: {
    /** WatsonX project ID */
    projectId: string;
    /** IAM API key for WatsonX */
    apiKey: string;
    /**
     * WatsonX inference endpoint.
     * The IBM Cloud Console URL (IBM_URL) is for the browser dashboard.
     * Actual API calls go to the regional ML endpoint (IBM_WATSONX_URL).
     */
    serviceUrl: string;
    /** Default model — granite-13b-chat is optimised for conversational Q&A */
    model: string;
    /** Fallback model if primary is unavailable */
    fallbackModel: string;
    /** Generation parameters */
    params: {
        maxNewTokens: number;
        minNewTokens: number;
        temperature: number;
        topP: number;
        repetitionPenalty: number;
    };
};
/** Returns true only when the required credentials are present */
export declare const isIBMConfigured: () => boolean;
//# sourceMappingURL=ibm.d.ts.map