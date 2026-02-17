import cors from "cors";
import express from "express";
import { healthcheckDb } from "../lib/db.js";
import { apiRouter } from "./router.js";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));

  app.get("/health", async (_req, res) => {
    try {
      await healthcheckDb();
      res.status(200).json({ ok: true, db: "up" });
    } catch {
      res.status(503).json({ ok: false, db: "down" });
    }
  });

  app.use("/api", apiRouter);

  return app;
}
