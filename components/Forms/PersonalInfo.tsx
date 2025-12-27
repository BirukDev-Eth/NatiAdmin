"use client"

import { useContext } from "react"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { AboutContext } from "@/context/about"
import { uploadProfileImage } from "@/services/cloudinary";

export const PersonalInfo = () => {
  const context = useContext(AboutContext)

  if (!context) {
    throw new Error("PersonalInfo must be used within AboutProvider")
  }

  const {
    name,
    setName,
    description,
    setDescription,
    setProfileImageUrl,
    setProfile,
  } = context

const handleImageProfile = async (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log("Uploading profile image...");
  const file = e.target.files?.[0];
  if (!file) return;

  try {
    setProfile(true); // mark that profile is being edited

    // Upload to Cloudinary
    const url = await uploadProfileImage(file);

    // Save URL in context
    if (setProfileImageUrl) {
      setProfileImageUrl(url);
    }

    console.log("Uploaded profile URL:", url);
  } catch (err) {
    console.error("Profile upload failed", err);
  }
};


  return (
    <div className="border p-4 rounded-lg bg-background shadow-sm">
      <h2 className="text-xl font-bold mb-4">Personal Info</h2>

      <div className="space-y-3">
        <div className="space-y-1">
          <Label>Name</Label>
          <Input
            value={name}
            onChange={(e) => {
              setProfile(true)
              setName(e.target.value)
            }}
            placeholder="Your Name"
          />
        </div>

        <div className="space-y-1">
          <Label>Description</Label>
          <Textarea
            value={description}
            onChange={(e) => {
              setProfile(true)
              setDescription(e.target.value)
            }}
            placeholder="Description about you"
            rows={3}
          />
        </div>

        <div className="space-y-1">
          <Label>Profile</Label>
          <Input type="file" onChange={handleImageProfile} />
        </div>
      </div>
    </div>
  )
}
