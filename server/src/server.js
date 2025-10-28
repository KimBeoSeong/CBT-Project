/**
 * Node modules
 */
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import cors from "cors";
import cookieParser from "cookie-parser";
import nunjucks from 'nunjucks';

/**
 * Custom modules
 */
import { config } from "./config/index.js";
import { router } from "./routes/index.js";
import { connectToDatabase } from "./libs/mysql.js";
import { logger } from "./libs/winston.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();

app.set('trust proxy', true);

app.set('view engine', 'html');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

nunjucks.configure(path.join(__dirname, 'views'), {
  express: app,
  watch: true,
  autoescape: true,
});

app.use(express.static(path.join(__dirname, 'public')));

const server = createServer(app);
export const io = new Server(server);

// Configure cors origin
const corsOption = {
  origin: (origin, callback) => {
    const whiteList = ["*"];
    if (config.NODE_ENV === "development" || whiteList.includes(origin)) {
      callback(null, true);
    } else {
      // Reject requests from non-whitelisted origins
      callback(
        new Error(`CORS error: ${origin} is not allowed by CORS`),
        false
      );
      logger.error(`CORS error: ${origin} is not allowed by CORS`);
    }
  },
};

app.use(cors(corsOption));

// Use requested json parsing
app.use(express.json());

app.use(cookieParser());

/**
 * 서버 진입점
 */
(async () => {
  try {
    await connectToDatabase();

    app.use("/", router);

    server.listen(config.PORT, () => {
      logger.info(`Server listening: http://localhost:${config.PORT}`);
    });
  } catch (err) {
    logger.error(`Server error: ${err}`);
  }
})();

const handleServerShutdown = () => {
  // database disconnecting

  logger.info("Server shutdown");
  process.exit(0);
};

process.on("SIGINT", handleServerShutdown);
process.on("SIGTERM", handleServerShutdown);

process.on("uncaughtException", (err) => {
  logger.error(`Uncaught exception: ${err.stack || err}`);
});

process.on("unhandledRejection", (reason) => {
  logger.error(`Unhandled rejection: ${reason}`);
});