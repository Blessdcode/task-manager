import { Router } from "express";
import uploadImageCloudinary from "../utils/uploadingCloudinary.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/multer.js";
import User from "../model/userModel.js";

const router = Router();

router.post(
  "/upload-image",
  protect,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

        const userId = User._id

      const uploadResult = await uploadImageCloudinary(req.file, userId);
      res
        .status(200)
        .json({ message: "Image uploaded successfully", uploadResult });
    } catch (error) {
      console.error("Error uploading image:", error);
      res
        .status(500)
        .json({ message: "Image upload failed", error: error.message });
    }
  }
);

export default router;
