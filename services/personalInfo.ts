// src/services/personalInfo.ts

const API_URL = "https://nati-production.up.railway.app/api/personal_info/";

interface PersonalInfo {
  id?: number;
  name: string;
  description: string;
  image?: string; // URL returned from backend
}

const getAuthHeader = () => ({
  Authorization: `Token ${localStorage.getItem("token")}`,
});

// We don't set Content-Type for FormData — browser handles it
const getJsonHeader = () => ({
  ...getAuthHeader(),
  "Content-Type": "application/json",
});

/**
 * Save or update personal info
 * Uses POST for create, PUT for update (adjust if your backend uses PATCH)
 */
export const savePersonalInfo = async (data: {
  name: string;
  description: string;
  image?: string;
}): Promise<PersonalInfo> => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("description", data.description);
  console.log(data)
  if (data.image) {
    formData.append("image", data.image);
  }
 const formDataObject = Object.fromEntries(formData.entries())
console.log(formDataObject)

  const res = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeader(), // ❗ do NOT set Content-Type for FormData
    body: formData,
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to save personal info: ${errorText}`);
  }
  return res.json();
};


/**
 * Optional: Fetch current personal info (useful for initial load)
 */
export const fetchPersonalInfo = async (): Promise<PersonalInfo | null> => {
  const res = await fetch(API_URL, { headers: getAuthHeader() });
  if (!res.ok) {
    if (res.status === 404) return null; // Not created yet
    throw new Error("Failed to fetch personal info");
  }
  return res.json();
};