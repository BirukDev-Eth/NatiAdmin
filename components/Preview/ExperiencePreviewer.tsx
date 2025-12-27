"use client"

import { useContext } from "react"
import { EditingExperience } from "../Editings/EditingExperience"
import { AboutContext } from "@/context/about"
import { ExperienceView } from "../Views/ExperenceView"
import { useLoadExperiences } from "@/hooks/loadExperiences"
export const ExperiencePreviewer = () => {
  const context = useContext(AboutContext)
  if (!context) {
    throw new Error("ExperiencePreviewer must be used within AboutProvider")
  }

  const {
    experiences,
    editingId,
    setEditingId,
  } = context

 useLoadExperiences()

  return (
    <div className="border p-4 rounded-lg bg-background shadow-sm">
      <h2 className="text-xl font-bold mb-4">Experience Preview</h2>

      {experiences.length === 0 && <p>No experience added.</p>}
{experiences.map((exp) => (
  <div
    key={exp.id}
    className="mb-6 border-b-2 border-slate-500 border-dashed"
  >
    {editingId === exp.id ? (
      <EditingExperience/>
    ) : (
      <div onClick={() => setEditingId(exp.id ?? null)}>
        <ExperienceView exp={exp}/>
      </div>
    )}
  </div>
))}

    </div>
  )
}
