const API_URL = "https://nati-production.up.railway.app/api/education/";

interface Education {
  end_date: string;
  start_date: string;
  id?: number;
  degree: string;
  school: string;
}

const getAuthHeader = () => ({
  Authorization: `Token ${localStorage.getItem("token")}`,
  "Content-Type": "application/json",
});

const convetor = (edu: Education) => ({
  ...edu,
  start_date: edu.start_date, // rename start → start_date
  end_date: edu.end_date,     // rename end → end_date
});

export const fetchEducations = async (): Promise<Education[]> => {
  const res = await fetch(API_URL, { headers: getAuthHeader() });
  if (!res.ok) throw new Error("Failed to fetch educations");
  return res.json();
};

export const addEducation = async (edu: Education) => {
  console.log(edu);
  const finalEdu = convetor(edu);
  const res = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeader(),
    body: JSON.stringify(finalEdu),
  });
  if (!res.ok) throw new Error("Failed to add education");
  return res.json();
};

export const updateEducation = async (id: number, edu: Education) => {
  const finalEdu = convetor(edu);
const payloadForBackend: {
  id?: number;
  start_date: string;
  end_date: string | null;  // null if ongoing
  degree: string;
  school: string;
} = {
  id: finalEdu.id,
  start_date: finalEdu.start_date,
  end_date: finalEdu.end_date !== undefined ? finalEdu.end_date : null,
  degree: finalEdu.degree,
  school: finalEdu.school,
};
  console.log(payloadForBackend);
  const res = await fetch(`${API_URL}${id}/`, {
    method: "PUT",
    headers: getAuthHeader(),
    body: JSON.stringify(payloadForBackend),
  });
  if (!res.ok) throw new Error("Failed to update education");
  return res.json();
};

export const deleteEducation = async (id: number) => {
  const res = await fetch(`${API_URL}${id}/`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  return res.ok;
};
