import { Router } from "express";
import asyncHandler from "express-async-handler";
import uploadImageCloudinary from "../utils/uploadingCloudinary.js";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/multer.js";
import Image from "../model/imageModel.js";
import ErrorResponse from "../helpers/errorResponse.js";

const router = Router();

router.post(
  "/upload-image",
  protect,
  upload.single("image"),
  asyncHandler(async (req, res, next) => {
    if (!req.file) {
      return next(new ErrorResponse("No file uploaded", 400));
    }

    let uploadResult;
    try {
      uploadResult = await uploadImageCloudinary(req.file);
    } catch (error) {
      console.error("Error uploading image:", error);
      return next(new ErrorResponse("Image upload failed", 500));
    }

    const image = await Image.create({
      userId: req.user._id,
      publicId: uploadResult.public_id,
      url: uploadResult.secure_url,
    });

    res
      .status(200)
      .json({ message: "Image uploaded successfully", uploadResult, image });
  })
);

export default router;
