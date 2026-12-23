import multer from "multer";
import ErrorResponse from "../helpers/errorResponse.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(
        new ErrorResponse(
          "Invalid file type. Only JPEG, PNG, and GIF are allowed.",
          400
        )
      );
    }
    cb(null, true);
  },
});

export default upload;
