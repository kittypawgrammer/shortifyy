
import { redisClient } from "../config/redis";

// Get a URL from Redis cache
export const getCachedUrl = async (
  shortCode: string
): Promise<string | null> => {
  if (!redisClient.isReady) {
    return null;
  }

  try {
    return await redisClient.get(`url:${shortCode}`);
  } catch (error) {
    console.error("Redis cache read failed:", error);
    return null;
  }
};

// Store a URL in Redis cache
export const cacheUrl = async (
  shortCode: string,
  originalUrl: string,
  ttlSeconds: number
): Promise<void> => {
  if (!redisClient.isReady) {
    return;
  }

  try {
    await redisClient.set(`url:${shortCode}`, originalUrl, {
      EX: ttlSeconds,
    });
  } catch (error) {
    console.error("Redis cache write failed:", error);
  }
};
