import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getUser,
  userLoginStatus,
  verifyEmail,
  verifyUser,
} from "../controllers/auth/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/user", protect, getUser);
router.get("/login-status", protect, userLoginStatus);

router.post("/verify-email", protect, verifyEmail);
router.get("/verify-user/:token", verifyUser);

export default router;
