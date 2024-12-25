import Image from "../../model/imageModel.js";
import asyncHandler from "express-async-handler";
import ErrorResponse from "../../helpers/errorResponse.js";

// router.post("/upload-image", protect, upload.single("image"), async (req, res) => {



export const uploadImage = asyncHandler(async (req, res, next) => {
    try{
        if (!req.file) {
            return next(new ErrorResponse("No file uploaded", 400));
        }

        const userId = req.user.id
        const uploadResult = await uploadImageCloudinary(req.file, userId);

        const savedImage = await Image.create({
            userId,
            publicId: uploadResult.public_id,
            url: uploadResult.secure_url,
        });
        res.status(200).json({ message: "Image uploaded successfully", savedImage });

    }catch(error){
        console.error("Error uploading image:", error);
       return next(new ErrorResponse("Image upload failed", error.message));
    }
})