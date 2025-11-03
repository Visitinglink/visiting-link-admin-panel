import express from "express";
import { registerUser, loginUser, getProfile, adminLogin, setPassword, mintAuthCode, exchangeAuthCode } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/set-password", setPassword);
router.post("/admin-login", adminLogin);
router.get("/profile", protect, getProfile);
// Short-lived auth code flow
router.post("/mint-code", protect, mintAuthCode);
router.post("/exchange-code", exchangeAuthCode);

export default router;
