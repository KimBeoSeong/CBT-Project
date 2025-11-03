/**
 * Node modules
 */
import dotenv from "dotenv";
import { add } from 'date-fns';

dotenv.config();

export const config = {
  PORT: process.env.PORT || 8080,
  NODE_ENV: process.env.NODE_ENV || "development",

  COOKIE_SECRET: process.env.COOKIE_SECRET,

  DB_HOST: process.env.DB_HOST,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  DB_PORT: Number(process.env.DB_PORT) || 3306,
  DB_NAME: process.env.DB_NAME,
  
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  LOKI_URL: process.env.LOKI_URL,
  CBT_END_TIME: add(new Date(), { hours: 1 }),
  
  REDIS_HOST: process.env.REDIS_HOST,
  REDIS_PORT: process.env.REDIS_PORT,
  REDIS_USER: process.env.REDIS_USER,
  REDIS_PASS: process.env.REDIS_PASS,

  NODEMAILER_USER: process.env.NODEMAILER_USER,
  NODEMAILER_PASS: process.env.NODEMAILER_PASS,
  NODEMAILER_SERV: process.env.NODEMAILER_SERV,

  SESSION_KEY: process.env.SESSION_KEY,

  INSTANCE_CONNECTION_NAME: process.env.INSTANCE_CONNECTION_NAME,
};
