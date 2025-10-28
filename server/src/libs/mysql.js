/**
 * Node modules
 */
import { createPool } from "mysql2/promise";

/**
 * Custom modules
 */
import { config } from "../config/index.js";
import { logger } from "./winston.js";

const dbConfig = {
  host: config.DB_HOST,
  user: config.DB_USER,
  password: config.DB_PASS,
  port: config.DB_PORT,
  database: config.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

export const pool = createPool(dbConfig);

export const connectToDatabase = async () => {
  try {
    const connection = await pool.getConnection();
    logger.info("Database has been connected successfully:", dbConfig);
    connection.release();
  } catch (err) {
    if (err instanceof Error) throw err;
    logger.error("Database connection failed", err);
  }
};

export const disconnectDatabase = async () => {
  try {
    await pool.end();
  } catch (err) {
    if (err instanceof Error) throw err;
    logger.error("Database connection failed", err);
  }
}
