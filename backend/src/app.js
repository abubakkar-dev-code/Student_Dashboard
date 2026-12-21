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
    origin: [
      env.frontend_url,
      "https://student-dashboard-brown-beta.vercel.app",
    ],
    credentials: true,
  }),
);
app.use("/student", studentRoutes);

export default app;
