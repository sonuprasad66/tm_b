import redis from '../config/redis';
import { logger } from '../config/logger';
import { CACHE_KEY_PREFIX, CACHE_TTL } from '../constants/task.constants';

export class CacheService {
  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await redis.get(key);
      if (data) {
        logger.debug(`Cache HIT: ${key}`);
        return JSON.parse(data) as T;
      }
      logger.debug(`Cache MISS: ${key}`);
      return null;
    } catch (error) {
      logger.error('Cache get error:', error);
      return null;
    }
  }

  async set(key: string, value: unknown, ttl = CACHE_TTL): Promise<void> {
    try {
      await redis.setex(key, ttl, JSON.stringify(value));
      logger.debug(`Cache SET: ${key}`);
    } catch (error) {
      logger.error('Cache set error:', error);
    }
  }

  async del(key: string): Promise<void> {
    try {
      await redis.del(key);
      logger.debug(`Cache DEL: ${key}`);
    } catch (error) {
      logger.error('Cache delete error:', error);
    }
  }

  async invalidateUserTaskCache(userId: string): Promise<void> {
    const pattern = `${CACHE_KEY_PREFIX}${userId}*`;
    try {
      const keys = await redis.keys(pattern);
      if (keys.length > 0) {
        await redis.del(...keys);
        logger.debug(`Cache invalidated for pattern: ${pattern}`);
      }
    } catch (error) {
      logger.error('Cache invalidation error:', error);
    }
  }

  async invalidateOrganizationTaskCache(organizationId: string): Promise<void> {
    const pattern = `tasks:org:${organizationId}*`;
    try {
      const keys = await redis.keys(pattern);
      if (keys.length > 0) {
        await redis.del(...keys);
      }
    } catch (error) {
      logger.error('Cache invalidation error:', error);
    }
  }

  buildTaskCacheKey(userId: string, filters: Record<string, unknown>): string {
    const filterStr = Object.entries(filters)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}:${v}`)
      .join(':');
    return `${CACHE_KEY_PREFIX}${userId}:${filterStr}`;
  }
}

export const cacheService = new CacheService();
