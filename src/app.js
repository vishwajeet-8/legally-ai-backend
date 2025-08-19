import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import templateRoutes from "./routes/templateRoutes.js";
import intakeRoutes from "./routes/intakeRoutes.js";
const app = express();

// ✅ CORS must be first
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(bodyParser.json());

app.use("/templates", templateRoutes);
app.use("/intakes", intakeRoutes);

export default app;
