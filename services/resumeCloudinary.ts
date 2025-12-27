// Cloudinary unsigned upload
const CLOUD_NAME = "drpuygxkj";        // replace with your Cloudinary cloud name
const UPLOAD_PRESET = "nati_portifolio"; // replace with your unsigned upload preset

/**
 * Upload any file (PDF, DOC, TXT) to Cloudinary
 */
export const uploadResume = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`, // "auto" for any file type
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) throw new Error("Cloudinary file upload failed");

  const data = await res.json();
  return data.secure_url; // 👈 Cloudinary file URL
};
