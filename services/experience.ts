const API_URL = "https://nati-production.up.railway.app/api/experience/";

interface Experience {
  id?: number;
  start_date: string;
  end_date: string;
  role: string;
  company: string;
}

const getAuthHeader = () => ({
  Authorization: `Token ${localStorage.getItem("token")}`,
  "Content-Type": "application/json",
});

export const fetchExperiences = async (): Promise<Experience[]> => {
  const res = await fetch(API_URL, { headers: getAuthHeader() });
  if (!res.ok) throw new Error("Failed to fetch experiences");
  return res.json();
};

export const addExperience = async (exp: Experience) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeader(),
    body: JSON.stringify(exp),
  });
  if (!res.ok) throw new Error("Failed to add experience");
  return res.json();
};

export const updateExperience = async (id: number, exp: Experience) => {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "PUT",
    headers: getAuthHeader(),
    body: JSON.stringify(exp),
  });
  if (!res.ok) throw new Error("Failed to update experience");
  return res.json();
};

export const deleteExperience = async (id: number) => {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  return res.ok;
};
