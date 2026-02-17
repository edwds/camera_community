import { Router } from "express";
import { z } from "zod";
import { badRequest, created, ok } from "../lib/response.js";

export const galleryRouter = Router();

const createGalleryPostSchema = z.object({
  title: z.string().min(1),
  caption: z.string().optional(),
  cameraId: z.string().uuid().optional(),
  lensId: z.string().uuid().optional(),
  filmId: z.string().uuid().optional(),
  topicId: z.string().uuid().optional(),
  aiCommentEnabled: z.boolean().default(true)
});

galleryRouter.get("/posts", (_req, res) => {
  return ok(res, { message: "Gallery feed" });
});

galleryRouter.post("/posts", (req, res) => {
  const parsed = createGalleryPostSchema.safeParse(req.body);
  if (!parsed.success) {
    return badRequest(res, "Invalid gallery payload");
  }

  return created(res, {
    message: "Create gallery post + enqueue AI critique",
    payload: parsed.data
  });
});

galleryRouter.get("/posts/:postId", (req, res) => {
  return ok(res, { postId: req.params.postId, message: "Gallery post detail" });
});

galleryRouter.post("/posts/:postId/comments", (req, res) => {
  return created(res, { postId: req.params.postId, message: "Create comment" });
});
