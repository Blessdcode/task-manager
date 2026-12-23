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
  updateUser,
} from "../controllers/auth/userController.js";
import {
  deleteUser,
  getAllUsers,
} from "../controllers/auth/adminControllers.js";

import {
  protect,
  adminMiddleware,
  creatorMiddleware,
} from "../middleware/authMiddleware.js";
import { loginLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginLimiter, loginUser);
router.post("/logout", logoutUser);
router.get("/get-user", protect, getUser);
router.get("/login-status", protect, userLoginStatus);

router.post("/verify-email", protect, verifyEmail);
router.post("/verify-user/:verificationToken", verifyUser);

router.patch("/update-password", protect, updatePassword);
router.put("/update-user", protect, updateUser);

// Admin routes
router.delete("/delete-user/:id", protect, adminMiddleware, deleteUser);
router.get("/get-all-users", protect, creatorMiddleware, getAllUsers);

export default router;
