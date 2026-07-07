export declare const query: (_text: string, _params?: unknown[]) => Promise<{
    rows: Record<string, unknown>[];
}>;
export declare const getClient: () => Promise<{
    query: () => Promise<{
        rows: never[];
    }>;
    release: () => void;
}>;
declare const _default: {
    query: (_text: string, _params?: unknown[]) => Promise<{
        rows: Record<string, unknown>[];
    }>;
};
export default _default;
//# sourceMappingURL=database.d.ts.map