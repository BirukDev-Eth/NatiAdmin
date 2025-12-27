"use client"

import { useContext } from "react"
import { Input } from "@/components/ui/input"
import { AboutContext } from "@/context/about"
import { uploadResume } from "@/services/resumeCloudinary"

const API_URL = "https://nati-production.up.railway.app/api/resume/"

export const ResumeUpload = () => {
  const context = useContext(AboutContext)
  if (!context) throw new Error("ResumeUpload must be used within AboutProvider")

  const { setResume } = context

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      // 1️⃣ Upload to Cloudinary
      const url = await uploadResume(file)
      console.log("Uploaded resume URL:", url)

      // 2️⃣ Save URL in context
      setResume(url)

      // 3️⃣ Send URL to backend
      const token = localStorage.getItem("token") // if you use token auth
      const res = await fetch(API_URL, {
        method: "POST", // or PUT if updating
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({ url: url }),
      })

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(`Failed to save resume to backend: ${errorText}`)
      }

      console.log("Resume saved to backend successfully")
    } catch (err) {
      console.error("Resume upload failed:", err)
    }
  }

  return (
    <div className="border p-4 rounded-lg bg-background shadow-sm">
      <h2 className="text-xl font-bold mb-4">Resume Upload</h2>
      <Input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleResumeUpload}
      />
    </div>
  )
}
