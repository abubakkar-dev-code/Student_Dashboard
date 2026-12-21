import express from "express";
import {
  createStudent,
  getAllStudent,
} from "../controllerws/student.controller.js";

const router = express.Router();

router.post("/", createStudent);
router.get("/", getAllStudent);

export default router;
