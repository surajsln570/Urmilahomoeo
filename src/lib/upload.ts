import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function saveUploadedFile(file: File, folder: "hero" | "treatments" | 'doctors'): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error || !result) return reject(error);
        resolve(result);
      }
    ).end(buffer);
  });

  return result.secure_url;
}

export async function deleteUploadedFile(url: string): Promise<void> {
  try {
    const matches = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-z]+$/i);
    if (!matches) return;
    await cloudinary.uploader.destroy(matches[1]);
  } catch {
    // Non-fatal
  }
}

export function validateImage(file: File, maxSizeMb = 2) {
  const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
  if (!allowed.includes(file.type)) {
    return "Only jpg, jpeg, png, webp files are allowed.";
  }
  if (file.size > maxSizeMb * 1024 * 1024) {
    return `File size must be less than ${maxSizeMb}MB.`;
  }
  return null;
}