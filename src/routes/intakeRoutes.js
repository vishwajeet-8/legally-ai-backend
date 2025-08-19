import express from "express";
import { createIntake, getIntakes } from "../controllers/intakeController.js";

const router = express.Router();

router.post("/", createIntake);
router.get("/:templateId", getIntakes);

export default router;
