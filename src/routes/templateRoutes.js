import express from "express";
import {
  createTemplate,
  getTemplate,
} from "../controllers/templateController.js";

const router = express.Router();

router.post("/", createTemplate);
router.get("/", getTemplate);

export default router;
