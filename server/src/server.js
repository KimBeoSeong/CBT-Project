/**
 * Node modules
 */
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import cors from "cors";
import cookieParser from "cookie-parser";

/**
 * Custom modules
 */
import { config } from "./config/index.js";
import { router } from "./routes/index.js";
import { connectToDatabase } from "./lib/mysql.js";

const app = express();

const server = createServer(app);
const io = new Server(server);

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
    }
  },
};

app.use(cors(corsOption));

// Use requested json parsing
app.use(express.json());

app.use(cookieParser());

/**
 * App init
 */
(async () => {
  try {
    await connectToDatabase();

    io.on("connection", (socket) => {
      console.log(`Socket connnected: ${socket.id}`);
    });

    app.use("/", router);

    server.listen(config.PORT, () => {
      console.log(`Server listening: http://localhost:${config.PORT}`);
    });
  } catch (err) {
    console.error(`Server error: ${err}`);
  }
})();

const handleServerShutdown = () => {
  // database disconnecting

  console.log("Server shutdown");
  process.exit(0);
};

process.on("SIGINT", handleServerShutdown);
process.on("SIGTERM", handleServerShutdown);
