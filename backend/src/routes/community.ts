import { Router } from "express";
import { z } from "zod";
import { badRequest, created, ok } from "../lib/response.js";

export const communityRouter = Router();

const createThreadSchema = z.object({
  topicId: z.string().uuid().optional(),
  title: z.string().min(1),
  body: z.string().min(1),
  aiCommentEnabled: z.boolean().default(false)
});

communityRouter.get("/threads", (_req, res) => {
  return ok(res, { message: "Thread list" });
});

communityRouter.post("/threads", (req, res) => {
  const parsed = createThreadSchema.safeParse(req.body);
  if (!parsed.success) {
    return badRequest(res, "Invalid thread payload");
  }

  return created(res, {
    message: "Create thread + enqueue AI reply when enabled",
    payload: parsed.data
  });
});

communityRouter.get("/threads/:threadId", (req, res) => {
  return ok(res, { threadId: req.params.threadId, message: "Thread detail" });
});

communityRouter.post("/threads/:threadId/posts", (req, res) => {
  return created(res, { threadId: req.params.threadId, message: "Create thread reply" });
});
