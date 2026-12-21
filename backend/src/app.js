import express from "express";
import studentRoutes from "./routes/student.routes.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use("/student", studentRoutes);

export default app;
