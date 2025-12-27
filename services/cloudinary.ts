// Cloudinary unsigned upload
const CLOUD_NAME = "drpuygxkj";        // replace with your Cloudinary cloud name
const UPLOAD_PRESET = "nati_portifolio"; // replace with your unsigned upload preset

/**
 * Upload a file to Cloudinary and return the secure URL
 */
export const uploadProfileImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) {
    throw new Error("Cloudinary upload failed");
  }

  const data = await res.json();
  return data.secure_url; // 👈 this is the final URL
};
