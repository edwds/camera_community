import { Router } from "express";
import { aiRouter } from "../routes/ai.js";
import { authRouter } from "../routes/auth.js";
import { communityRouter } from "../routes/community.js";
import { galleryRouter } from "../routes/gallery.js";
import { gearRouter } from "../routes/gear.js";
import { marketRouter } from "../routes/market.js";
import { mypageRouter } from "../routes/mypage.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/gear", gearRouter);
apiRouter.use("/gallery", galleryRouter);
apiRouter.use("/community", communityRouter);
apiRouter.use("/mypage", mypageRouter);
apiRouter.use("/ai", aiRouter);
apiRouter.use("/market", marketRouter);
