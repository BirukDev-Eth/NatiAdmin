"use client"

import { useContext } from "react"
import { ExperiencePreviewer } from "../Preview/ExperiencePreviewer"
import { PersonalInfo } from "../Forms/PersonalInfo"
import { AddExperaince } from "../Forms/AddExperaince"
import { AddEducation } from "../Forms/AddEducation"
import { ResumeUpload } from "../Forms/ResumeUpload"
import { ProfilePreviewer } from "../Preview/ProfilePreviewer"
import { EducationPreviewer } from "../Preview/EducationPreviewer"
import { ResumePreviewer } from "../Preview/Resume"
import { AboutProvider, AboutContext } from "@/context/about"
import { useResume } from "@/hooks/useResume";
function AboutContent() {
  const context = useContext(AboutContext)

  if (!context) {
    throw new Error("AboutContent must be used within AboutProvider")
  }

  const { resume, setResume, issetResumeloading } = context;

    useResume({
    setResume,
    issetResumeloading,
  });

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Left Column */}
      <div className="space-y-6 grid grid-cols-2 gap-10">
        <PersonalInfo />
        <AddExperaince />
        <AddEducation />
        <ResumeUpload />
      </div>

      {/* Right Column */}
      <div className="grid grid-cols-2 gap-10">
        <ProfilePreviewer />
        <ExperiencePreviewer />
        <EducationPreviewer />
        {resume && <ResumePreviewer />}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <AboutProvider>
      <AboutContent />
    </AboutProvider>
  )
}
