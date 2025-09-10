import express from "express";
import submissionRoutes from "./submissionRoutes.js";
import cardRoutes from "./cardRoutes.js";
import authRoutes from "./authRoutes.js";

const router = express.Router();

router.use("/submissions", submissionRoutes);
router.use("/cards", cardRoutes);
router.use("/auth", authRoutes);

export default router;
