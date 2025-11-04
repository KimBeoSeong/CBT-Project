/**
 * Node modules
 */
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import cookieParser from "cookie-parser";
import nunjucks from 'nunjucks';
import path from "node:path";

/**
 * Custom modules
 */
import { config } from "./config/index.js";
import { router } from "./routes/index.js";
import { connectToDatabase, disconnectDatabase } from "./libs/mysql.js";
import { logger } from "./libs/winston.js";
import { fileURLToPath } from "node:url";
import { connectRedis } from "./libs/redis.js";
import { sessionMiddleware } from "./libs/express-session.js";
import { connectSocket, socketHandler } from "./socket/index.js";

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

const server = createServer(app);
export const io = new Server(server);

app.use('/public', express.static(path.join(__dirname, 'public')));

//'post' : formdata parsing
app.use(express.urlencoded({ extended: true }));

app.use(sessionMiddleware);

// Use requested json parsing
app.use(express.json());

app.use(cookieParser(config.COOKIE_SECRET));

/**
 * 서버 진입점 IIFE 함수 선언을 통해 서버 시작 시 최초로 1회만 동작
 */
(async () => {
  try {
    // MySQL 데이터베이스 연결
    await connectToDatabase();

    // Redis 메모리 데이터베이스 연결
    connectRedis();

    connectSocket('connect', socketHandler);

    app.use("/", router);

    server.listen(config.PORT, () => {
      logger.info(`Server listening: http://localhost:${config.PORT}`);
    });
  } catch (err) {
    logger.error(`Server error: ${err}`);
  }
})();


const handleServerShutdown = async () => {
  await disconnectDatabase();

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