import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getUser,
  userLoginStatus,
  verifyEmail,
  verifyUser,
  updatePassword,
} from "../controllers/auth/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/user", protect, getUser);
router.get("/login-status", protect, userLoginStatus);

router.post("/verify-email", protect, verifyEmail);
router.post("/verify-user/:verificationToken", verifyUser);

router.patch("/update-password", protect, updatePassword);

export default router;
