import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import connect from "./src/db/connect-mongodb.js";
import errorHandler from "./src/helpers/errorhandler.js";
import originCheck from "./src/middleware/originCheck.js";
import tasksRoutes from "./src/routes/tasksRoutes.js";
import uploadRoutes from "./src/routes/uploadRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";

dotenv.config();

const port = process.env.PORT || 8080;

const app = express();

// Number of reverse proxies in front of the app (e.g. 1 on most hosts), so the
// login rate limiter sees the real client IP. Leave unset when there is none.
if (process.env.TRUST_PROXY) {
  app.set("trust proxy", Number(process.env.TRUST_PROXY));
}

const corsOptions = {
  origin: process.env.FRONTEND_URL,
  credentials: true, // Allow credentials (cookies, authorization headers)
};

app.use(cors(corsOptions));
app.use(originCheck);
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1", tasksRoutes);
app.use("/api/v1", uploadRoutes);
app.use("/api/v1", userRoutes);

// Must stay after the routes
app.use(errorHandler);

const server = async () => {
  try {
    await connect();

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.log("Failed to start server...", error.message);
    process.exit(1);
  }
};

server();
