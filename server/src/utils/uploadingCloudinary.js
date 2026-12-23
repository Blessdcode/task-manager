import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

const isConfigured =
  process.env.CLOUD_NAME &&
  process.env.CLOUD_API_KEY &&
  process.env.CLOUD_SECRET_KEY;

if (!isConfigured) {
  console.warn("Missing Cloudinary configuration, image uploads will fail");
}

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_SECRET_KEY,
});

const uploadImageCloudinary = async (image) => {
  if (!isConfigured) {
    throw new Error("Image uploads are not configured");
  }

  const buffer = image?.buffer || Buffer.from(await image.arrayBuffer());

  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: "to-do" }, (error, uploadResult) => {
        if (error) {
          console.error("Error uploading to Cloudinary:", error);
          return reject(error);
        }
        resolve(uploadResult);
      })
      .end(buffer);
  });
};

export default uploadImageCloudinary;
