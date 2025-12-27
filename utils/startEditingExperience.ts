import { Experience } from "@/context/about"
interface StartEditingParams {
  exp: Experience,
  setEditingId: (id: number | null) => void,
  setEditRole: (role: string) => void,
  setEditCompany: (company: string) => void,
  setEditStart: (start: string) => void,
  setEditEnd: (end: string) => void
}
export const startEditing = ({exp , setEditingId , setEditRole , setEditCompany , setEditStart , setEditEnd}:StartEditingParams) => {
  if (!exp.id) return; // safety check

  setEditingId(exp.id)
  setEditRole(exp.role || "")
  setEditCompany(exp.company || "")
  setEditStart(exp.start_date || "")
  setEditEnd(exp.end_date || "")
}
