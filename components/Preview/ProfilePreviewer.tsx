"use client"

import { useContext } from "react"
import { mdiCheckBold } from "@mdi/js"
import Icon from "@mdi/react"
import { AboutContext } from "@/context/about"
import { usePersonalInfo } from "@/hooks/usePersonalInfo"
import { savePersonalInfo } from "@/services/personalInfo"

export const ProfilePreviewer = () => {
  const context = useContext(AboutContext)

  if (!context) {
    throw new Error("ProfilePreviewer must be used within AboutProvider")
  }

  const {
    name,
    description,
    profile,
    setProfile,
    image,
    isloading,
    issetLoading
  } = context

  usePersonalInfo({
    setName: context.setName,
    setDescription: context.setDescription,
    setProfileImageUrl: context.setProfileImageUrl!,
    issetLoading: context.issetLoading,
  })

  return isloading ? (
   <div className="fixed inset-0 z-50 flex items-center justify-center">
  {/* Blur overlay */}
  <div className="absolute inset-0 bg-white/20 backdrop-blur-md"></div>

  {/* Spinner container */}
  <div className="relative z-10 flex items-center justify-center w-20 h-20 rounded-xl bg-white/30 backdrop-blur-lg shadow-lg">
    <div className="w-12 h-12 rounded-full border-4 border-slate-800 border-t-transparent animate-spin"></div>
  </div>
</div>

  ) : (
    <div className="border p-4 rounded-lg bg-background shadow-sm max-w-full relative">
      <h2 className="text-xl font-bold mb-4">About Preview</h2>

      <div className="w-24 h-24 mx-auto border-2 p-1 rounded-full border-slate-900 overflow-hidden">
        <img
          src={image || "/profile-placeholder.png"}
          alt="Profile preview"
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      <p className="text-center text-slate-700 mb-3">
        <strong>Name:</strong> {name || "N/A"}
      </p>

      <p className="break-words whitespace-pre-wrap">
        <strong>Description:</strong> {description || "N/A"}
      </p>

      {profile && (
        <div className="absolute inset-0 bg-gray-300/50 rounded-lg flex justify-end items-start">
          <button
            onClick={() => {
              setProfile(false)
              savePersonalInfo({ name, description , image })
            }}
            className="bg-white h-10 w-10 rounded-full m-3 flex justify-center items-center hover:bg-gray-800 transition"
          >
            <Icon path={mdiCheckBold} size={1.2} className="text-slate-500" />
          </button>
        </div>
      )}
    </div>
  )
}
