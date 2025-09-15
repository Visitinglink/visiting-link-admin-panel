import express from "express";
import submissionRoutes from "./submissionRoutes.js";
import cardRoutes from "./cardRoutes.js";
import authRoutes from "./authRoutes.js";
import categoryRoutes from "./categoryRoutes.js";
import inquiryRoutes from "./inquiryRoutes.js";

const router = express.Router();

router.use("/submissions", submissionRoutes);
router.use("/cards", cardRoutes);
router.use("/auth", authRoutes);
router.use("/categories", categoryRoutes);
router.use("/inquiries", inquiryRoutes);

export default router;
