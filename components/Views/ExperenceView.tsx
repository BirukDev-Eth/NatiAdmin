import { Experience } from "@/context/about"
import { useDeleteExperience } from "@/hooks/useDeleteExperience"
import {startEditing} from "@/utils/startEditingExperience"
import { useContext } from "react"
import { AboutContext } from "@/context/about"  
interface ExperienceViewProps {
  exp: Experience
}

export const ExperienceView = ({ exp }: ExperienceViewProps) => {
  const context = useContext(AboutContext)!
 const { handleDeleteExperience } = useDeleteExperience()
 const { setEditingId, setEditRole, setEditCompany, setEditStart, setEditEnd } = context
  return (
    <div
      className="relative cursor-pointer rounded-md p-2 bg-white hover:bg-gray-200 transition"
      onClick={() => startEditing({exp, setEditingId, setEditRole, setEditCompany, setEditStart, setEditEnd})}
    >
      <p className="font-semibold">Role: {exp.role}</p>
      <p>Company: {exp.company}</p>
      <p>
        {exp.start_date} → {exp.end_date}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation()
          handleDeleteExperience(exp.id!)
        }}
        className="absolute right-2 top-2 text-red-500"
      >
        &times;
      </button>
    </div>
  )
}
