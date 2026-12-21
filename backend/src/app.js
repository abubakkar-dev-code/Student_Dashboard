import express from "express";
import studentRoutes from "./routes/student.routes.js";
import cors from "cors";
import env from "./config/env.js";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: env.frontend_url,
    credentials: true,
  }),
);
app.use("/student", studentRoutes);

export default app;
