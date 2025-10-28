import Redis from "ioredis";
import { config } from "../config/index.js";

const redisConfig = {
  host: config.REDIS_HOST,
  port: config.REDIS_PORT,
  username: config.REDIS_USER,
  password: config.REDIS_PASS,
};

export const redis = new Redis(redisConfig);

