"use client"

import { useEffect } from "react"
import { fetchPersonalInfo } from "@/services/personalInfo"

interface UsePersonalInfoParams {
  setName: (v: string) => void
  setDescription: (v: string) => void
  setProfileImageUrl?: (v: string) => void
  issetLoading?: (v: boolean) => void
}

export const usePersonalInfo = ({
  setName,
  setDescription,
  setProfileImageUrl,
  issetLoading
}: UsePersonalInfoParams) => {
  useEffect(() => {
   const loadPersonalInfo = async () => {
  try {
    const response = await fetchPersonalInfo();  // could be object, array, or null
    let data;
 console.log("Fetched personal info response:", response);
   if (Array.isArray(response) && response.length > 0) {
  data = response[response.length - 1];  // Take the last item
} else {
  data = response;
}


    console.log("Processed data:", data);

    if (data) {
      setName(data.name || "");
      setDescription(data.description || "");
      if (data.image) {
        setProfileImageUrl?.(data.image);
      }
    }

    issetLoading?.(false);
  } catch (error) {
    console.error("Failed to load personal info:", error);
    issetLoading?.(false);
  }
};

    loadPersonalInfo()
  }, [setName, setDescription, setProfileImageUrl])
}
