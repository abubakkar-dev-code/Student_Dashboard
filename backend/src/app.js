import express from "express";
import studentRoutes from "./routes/student.routes.js";
import cors from "cors";
import env from "./config/env.js";
const app = express();

const allowedOrigins = env.frontend_url
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(express.json());
app.use(
  cors({
    origin(origin, callback) {
     
      if (!origin) return callback(null, true);
      const normalizedOrigin = origin.replace(/\/+$/, "");
      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  }),
);
app.use("/student", studentRoutes);

export default app;
