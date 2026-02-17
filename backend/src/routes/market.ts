import { Router } from "express";
import { created, ok } from "../lib/response.js";

export const marketRouter = Router();

marketRouter.get("/prices", (_req, res) => {
  return ok(res, { message: "Market prices" });
});

marketRouter.post("/collect/:source", (req, res) => {
  return created(res, { source: req.params.source, message: "Trigger crawler" });
});
