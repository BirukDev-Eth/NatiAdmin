"use client";

import { useEffect } from "react";
import { uploadResume } from "@/services/resumeCloudinary";

const API_URL = "https://nati-production.up.railway.app/api/resume/";

interface ResumeHookProps {
  setResume: (val: string | null) => void;
  issetResumeloading: (val: boolean) => void;
}

export const useResume = ({
  setResume,
  issetResumeloading,
}: ResumeHookProps) => {
  // 🔹 FETCH ON LOAD
 useEffect(() => {
  const fetchResume = async () => {
    console.log("Fetching resume...");
    issetResumeloading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(API_URL, {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      if (!res.ok) {
        if (res.status === 404) {
          setResume(null);
          return;
        }
        throw new Error("Failed to fetch resume");
      }

      const response = await res.json();
      console.log(response);
      let data;

      // Handle both array and object responses
      if (Array.isArray(response)) {
        data = response[0];  // Take the first (should be only one per user)
      } else {
        data = response;
      }

      console.log("Resume data:", data);


      if (data?.url) {
        setResume(data.url);
      } else {
        setResume(null);
      }
    } catch (err) {
      console.error("Error fetching resume:", err);
      setResume(null);
    } finally {
      issetResumeloading(false);
    }
  };

  fetchResume();
}, [setResume, issetResumeloading]);
  // 🔹 UPLOAD
  const handleResumeUpload = async (file: File) => {
    issetResumeloading(true);
    try {
      const url = await uploadResume(file);
      setResume(url); // instant UI update

      const token = localStorage.getItem("token");
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({ resume: url }),
      });
    } catch (err) {
      console.error("Resume upload failed:", err);
    } finally {
      issetResumeloading(false);
    }
  };

  return { handleResumeUpload };
};
