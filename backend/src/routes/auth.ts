import { Router } from "express";
import { z } from "zod";
import { badRequest, created } from "../lib/response.js";

export const authRouter = Router();

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  username: z.string().min(2).max(30)
});

authRouter.post("/signup", (req, res) => {
  const parsed = signUpSchema.safeParse(req.body);
  if (!parsed.success) {
    return badRequest(res, "Invalid signup payload");
  }

  return created(res, {
    message: "Signup route scaffolded",
    payload: parsed.data
  });
});

authRouter.post("/login", (_req, res) => {
  return created(res, { message: "Login route scaffolded" });
});
