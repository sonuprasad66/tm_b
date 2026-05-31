export declare class CacheService {
    get<T>(key: string): Promise<T | null>;
    set(key: string, value: unknown, ttl?: number): Promise<void>;
    del(key: string): Promise<void>;
    invalidateUserTaskCache(userId: string): Promise<void>;
    invalidateOrganizationTaskCache(organizationId: string): Promise<void>;
    buildTaskCacheKey(userId: string, filters: Record<string, unknown>): string;
}
export declare const cacheService: CacheService;
//# sourceMappingURL=cache.service.d.ts.map