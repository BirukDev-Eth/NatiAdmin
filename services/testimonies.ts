const TESTIMONY_API_URL = "https://nati-production.up.railway.app/api/testimonies/";

import {Testimonial} from "@/context/Testimonial"

const getAuthHeader = () => ({
  Authorization: `Token ${localStorage.getItem("token")}`,
  "Content-Type": "application/json",
});

// Fetch all testimonies
export const fetchTestimonies = async (): Promise<Testimonial[]> => {
  const res = await fetch(TESTIMONY_API_URL, { headers: getAuthHeader() });
  if (!res.ok) throw new Error("Failed to fetch testimonies");
  return res.json();
};

// Add a new testimony
export const addTestimony = async (testimony: Testimonial) => {
    console.log("we are")
  const res = await fetch(TESTIMONY_API_URL, {
    method: "POST",
    headers: getAuthHeader(),
    body: JSON.stringify(testimony),
  });
  if (!res.ok) throw new Error("Failed to add testimony");
  return res.json();
};

// Update a testimony
export const updateTestimony = async (id: number, testimony: Testimonial) => {
  const res = await fetch(`${TESTIMONY_API_URL}${id}/`, {
    method: "PUT",
    headers: getAuthHeader(),
    body: JSON.stringify(testimony),
  });
  if (!res.ok) throw new Error("Failed to update testimony");
  return res.json();
};

// Delete a testimony
export const deleteTestimony = async (id: number) => {
  const res = await fetch(`${TESTIMONY_API_URL}${id}/`, {
    method: "DELETE",
    headers: getAuthHeader(),
  });
  return res.ok;
};
