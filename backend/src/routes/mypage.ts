import { Router } from "express";
import { ok } from "../lib/response.js";

export const mypageRouter = Router();

mypageRouter.get("/profile", (_req, res) => {
  return ok(res, { message: "My profile" });
});

mypageRouter.get("/gears", (_req, res) => {
  return ok(res, { message: "My current gears + history" });
});

mypageRouter.get("/activities/gallery", (_req, res) => {
  return ok(res, { message: "My gallery activities" });
});

mypageRouter.get("/activities/community", (_req, res) => {
  return ok(res, { message: "My community activities" });
});
