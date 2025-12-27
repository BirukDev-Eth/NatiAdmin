"use client"

import { useContext } from "react"
import { AboutContext } from "@/context/about"
import { EditingEducation } from "../Editings/EditingEducation"
import { EducationView } from "../Views/EducationView"
import { useLoadEducations } from "@/hooks/loadEducations"
export const EducationPreviewer = () => {
  const context = useContext(AboutContext)

  if (!context) {
    throw new Error("EducationPreviewer must be used within AboutProvider")
  }

  const {
    educations,
    editingEduId,
  } = context

  useLoadEducations()
  return (
    <div className="border p-4 rounded-lg bg-background shadow-sm">
      <h2 className="text-xl font-bold mb-4">Education Preview</h2>

      {educations.length === 0 && <p>No education added.</p>}

      {educations.map((edu) => (
        <div
          key={edu.id}
          className="mb-5 border-b-2 border-slate-500 border-dashed relative"
        >
          {editingEduId === edu.id ? (
            <EditingEducation/>
          ) : (
           
             <EducationView edu={edu} />

          )}
        </div>
      ))}
    </div>
  )
}
