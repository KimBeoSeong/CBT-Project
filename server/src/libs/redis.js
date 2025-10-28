import Redis from "ioredis";
import { config } from "../config/index.js";
import { logger } from "./winston.js";

/**
 * @type {import('ioredis').RedisOptions}
 */
const redisConfig = {
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
  username: config.REDIS_USER,
  password: config.REDIS_PASS,
};

export const redis = new Redis(redisConfig);

export const connectRedis = () => {
  redis.on("connect", () => {
    logger.info("✅ Redis connected successfully!");
  });

  redis.on("error", (err) => {
    logger.error("❌ Redis connection error:", err);
  });

  redis.on("reconnecting", () => {
    logger.warn("🔄 Redis reconnecting...");
  });
};