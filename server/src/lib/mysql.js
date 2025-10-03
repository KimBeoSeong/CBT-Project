/**
 * Node modules
 */
import { createPool } from "mysql2/promise";

/**
 * Custom modules
 */
import { config } from "../config/index.js";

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

export const dbPool = createPool(dbConfig);

export const connectToDatabase = async () => {
  try {
    const connection = await dbPool.getConnection();
    console.log("Database has been connected successfully:", dbConfig);
    connection.release();
  } catch (err) {
    if (err instanceof Error) throw err;
    console.error("Database connection failed", err);
  }
};
