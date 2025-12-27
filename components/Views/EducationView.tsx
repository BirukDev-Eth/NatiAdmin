import { Education } from "@/context/about"
import { useDeleteEducation } from "@/hooks/useDeleteEducation"
import { startEditingEducation } from "@/utils/startEditingEducation"
import { useContext } from "react"
import { AboutContext } from "@/context/about"

interface EducationViewProps {
  edu: Education
}

export const EducationView = ({ edu }: EducationViewProps) => {
  const context = useContext(AboutContext)
  if (!context) {
    throw new Error("EducationView must be used within AboutProvider")
  }

  const {
    setEditingEduId,
    setEditEduStart,
    setEditEduEnd,
    setEditEduDegree,
    setEditEduSchool,
  } = context

  const { handleDeleteEducation } = useDeleteEducation()

  return (
    <div
      className="cursor-pointer rounded-md p-2 bg-white hover:bg-gray-200 transition"
      onClick={() =>
        startEditingEducation({
          edu,
          setEditingEduId,
          setEditEduStart,
          setEditEduEnd,
          setEditEduDegree,
          setEditEduSchool,
        })
      }
    >
      <p><strong>Degree:</strong> {edu.degree}</p>
      <p><strong>School:</strong> {edu.school}</p>
      <p>Start: {edu.start_date}</p>
      <p>End: {edu.end_date}</p>

      <button
        onClick={(e) => {
          e.stopPropagation()
          handleDeleteEducation(edu.id!)
        }}
        className="absolute right-2 top-2 text-red-500"
      >
        &times;
      </button>
    </div>
  )
}
