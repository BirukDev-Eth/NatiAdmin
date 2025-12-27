import { Education } from "@/context/about" 
interface StartEditingEducationParams {
  edu: Education,
  setEditingEduId: (id: number | null) => void,
  setEditEduDegree: (degree: string) => void,
  setEditEduSchool: (school: string) => void,
  setEditEduStart: (start: string) => void,
  setEditEduEnd: (end: string) => void
}
export const startEditingEducation = ({edu, setEditingEduId,setEditEduSchool,setEditEduDegree, setEditEduStart,setEditEduEnd}:StartEditingEducationParams) => {
  if (!edu.id) return; // safety check
  setEditingEduId(edu.id)
  setEditEduStart(edu.start_date || "")
  setEditEduEnd(edu.end_date || "")
  setEditEduDegree(edu.degree || "")
  setEditEduSchool(edu.school || "")
}