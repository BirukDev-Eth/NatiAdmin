"use client";

import { useContext } from "react";
import { AboutContext } from "@/context/about";


export const ResumePreviewer = () => {
  const context = useContext(AboutContext);
  if (!context) throw new Error("Must be used within AboutProvider");

  const { resume, isresumeloading } = context;

  // 🔹 Fetch resume & sync to context

if (isresumeloading) {
  return (
    <div className="border p-4 rounded-lg bg-white shadow-sm">
      <h2 className="text-xl font-bold mb-4">Uploaded Resume</h2>
      <p className="text-gray-600 flex items-center gap-2">
        <span className="inline-block w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></span>
        Loading resume...
      </p>
    </div>
  );
}

  if (!resume) {
    return <p>No resume uploaded yet.</p>;
  }

  return (
    <div className="border p-4 rounded-lg bg-background shadow-sm">
      <h2 className="text-xl font-bold mb-4">Uploaded Resume</h2>
      <a
        href={resume}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        View Resume
      </a>
    </div>
  );
};
