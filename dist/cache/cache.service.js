"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cacheService = exports.CacheService = void 0;
const redis_1 = __importDefault(require("../config/redis"));
const logger_1 = require("../config/logger");
const task_constants_1 = require("../constants/task.constants");
class CacheService {
    async get(key) {
        try {
            const data = await redis_1.default.get(key);
            if (data) {
                logger_1.logger.debug(`Cache HIT: ${key}`);
                return JSON.parse(data);
            }
            logger_1.logger.debug(`Cache MISS: ${key}`);
            return null;
        }
        catch (error) {
            logger_1.logger.error('Cache get error:', error);
            return null;
        }
    }
    async set(key, value, ttl = task_constants_1.CACHE_TTL) {
        try {
            await redis_1.default.setex(key, ttl, JSON.stringify(value));
            logger_1.logger.debug(`Cache SET: ${key}`);
        }
        catch (error) {
            logger_1.logger.error('Cache set error:', error);
        }
    }
    async del(key) {
        try {
            await redis_1.default.del(key);
            logger_1.logger.debug(`Cache DEL: ${key}`);
        }
        catch (error) {
            logger_1.logger.error('Cache delete error:', error);
        }
    }
    async invalidateUserTaskCache(userId) {
        const pattern = `${task_constants_1.CACHE_KEY_PREFIX}${userId}*`;
        try {
            const keys = await redis_1.default.keys(pattern);
            if (keys.length > 0) {
                await redis_1.default.del(...keys);
                logger_1.logger.debug(`Cache invalidated for pattern: ${pattern}`);
            }
        }
        catch (error) {
            logger_1.logger.error('Cache invalidation error:', error);
        }
    }
    async invalidateOrganizationTaskCache(organizationId) {
        const pattern = `tasks:org:${organizationId}*`;
        try {
            const keys = await redis_1.default.keys(pattern);
            if (keys.length > 0) {
                await redis_1.default.del(...keys);
            }
        }
        catch (error) {
            logger_1.logger.error('Cache invalidation error:', error);
        }
    }
    buildTaskCacheKey(userId, filters) {
        const filterStr = Object.entries(filters)
            .filter(([, v]) => v !== undefined)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([k, v]) => `${k}:${v}`)
            .join(':');
        return `${task_constants_1.CACHE_KEY_PREFIX}${userId}:${filterStr}`;
    }
}
exports.CacheService = CacheService;
exports.cacheService = new CacheService();
//# sourceMappingURL=cache.service.js.map