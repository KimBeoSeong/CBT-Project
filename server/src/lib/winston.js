/**
 * Node modules
 */
import winston from "winston";
import "winston-daily-rotate-file";
import LokiTransport from "winston-loki";

/**
 * Custom modules
 */
import { config } from "../config/index.js";

const { combine, timestamp, json, errors, printf, colorize } = winston.format;

const transports = [];

const consoleFormat = combine(
  colorize({ level: true }),
  timestamp({ format: "YYYY-MM-DD hh:mm:ss A" }),
  printf(({ timestamp, level, message, ...meta }) => {
    const metaStr = Object.keys(meta).length
      ? `\n${JSON.stringify(meta, null, 2)}`
      : "";

    return `${timestamp} [${level}]: ${message}${metaStr}`;
  })
);

const fileFormat = combine(timestamp(), errors({ stack: true }), json());

// If the application is not running in production, add a console transport
if (config.NODE_ENV !== "production") {
  transports.push(
    new winston.transports.Console({ format: consoleFormat }),
    new winston.transports.DailyRotateFile({
      dirname: "logs",
      filename: "%DATE%.log",
      datePattern: "YYYY-MM-DD",
      zippedArchive: true,
      maxSize: "20m",
      maxFiles: "14d",
      format: fileFormat,
    })
  );
}

// If the application is running in production, add a log on file and dashboard
if (config.NODE_ENV === "production") {
  transports.push(
    new winston.transports.DailyRotateFile({
      dirname: "logs",
      filename: "%DATE%.log",
      datePattern: "YYYY-MM-DD",
      zippedArchive: true,
      maxSize: "50m",
      maxFiles: "30d",
      format: fileFormat,
    }),
    new LokiTransport({
      host: config.LOKI_URL,
      labels: { app: "cbt-server", env: config.NODE_ENV },
      format: fileFormat,
      json: true,
      replaceTimestamp: true,
      onConnectionError: (err) =>
        logger.error("Loki connection error:", err),
    })
  );
}

// Create a logger instance using Winston
export const logger = winston.createLogger({
  level: config.LOG_LEVEL || "info",
  format: combine(timestamp(), errors({ stack: true }), json()), // Use JSON format for log messages
  transports,
  silent: config.NODE_ENV === "test", // Disable logging in test environment
});
