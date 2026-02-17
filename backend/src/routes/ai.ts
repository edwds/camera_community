import { Router } from "express";
import { created, ok } from "../lib/response.js";

export const aiRouter = Router();

aiRouter.get("/personas", (_req, res) => {
  return ok(res, { message: "AI personas" });
});

aiRouter.post("/comments/jobs", (_req, res) => {
  return created(res, { message: "Enqueue AI comment job" });
});

aiRouter.post("/comments/jobs/:jobId/process", (req, res) => {
  return created(res, { jobId: req.params.jobId, message: "Process AI comment job" });
});
