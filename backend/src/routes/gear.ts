import { Router } from "express";
import { ok } from "../lib/response.js";

export const gearRouter = Router();

gearRouter.get("/cameras", (_req, res) => {
  return ok(res, { message: "List cameras" });
});

gearRouter.get("/cameras/:cameraId", (req, res) => {
  return ok(res, { cameraId: req.params.cameraId, message: "Camera detail" });
});

gearRouter.get("/cameras/:cameraId/prices", (req, res) => {
  return ok(res, { cameraId: req.params.cameraId, message: "Camera market prices" });
});

gearRouter.get("/cameras/:cameraId/photos", (req, res) => {
  return ok(res, { cameraId: req.params.cameraId, message: "Photos by camera" });
});

gearRouter.get("/cameras/:cameraId/reviews", (req, res) => {
  return ok(res, { cameraId: req.params.cameraId, message: "Reviews by owners" });
});

gearRouter.get("/lenses", (_req, res) => {
  return ok(res, { message: "List lenses" });
});

gearRouter.get("/lenses/:lensId", (req, res) => {
  return ok(res, { lensId: req.params.lensId, message: "Lens detail" });
});

gearRouter.get("/lenses/:lensId/photos", (req, res) => {
  return ok(res, { lensId: req.params.lensId, message: "Photos by lens" });
});

gearRouter.get("/films", (_req, res) => {
  return ok(res, { message: "List films" });
});

gearRouter.get("/accessories", (_req, res) => {
  return ok(res, { message: "List accessories" });
});
