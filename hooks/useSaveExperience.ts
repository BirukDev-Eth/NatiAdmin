import { updateExperience } from "@/services/experience"
import { Experience } from "@/context/about"
interface DataType {
  editingId: number | null
  editRole: string
  editCompany: string
  editStart: string
  editEnd: string
}
interface SaveExperienceParams {
data:DataType,
saver:{
  setExperiences: (experiences: Experience[]) => void,
  setEditingId: (id: number | null) => void,
  setEditRole: (role: string) => void,
  setEditCompany: (company: string) => void,
  setEditStart: (start: string) => void,
  setEditEnd: (end: string) => void
},
experiences: Experience[]
}
export function useSaveExperience() {
  const saveEditExperience = async ({data , saver, experiences}:SaveExperienceParams) => {
    if (data.editingId === null) return

    const updatedExp = {
      role: data.editRole,
      company: data.editCompany,
      start_date: data.editStart,
      end_date: data.editEnd
    }

    try {
      const savedExp: Experience = await updateExperience(data.editingId, updatedExp)

      saver.setExperiences(
        experiences.map((exp: Experience) => (exp.id === data.editingId ? savedExp : exp))
      )

      // Clear editing state
      saver.setEditingId(null)
      saver.setEditRole("")
      saver.setEditCompany("")
      saver.setEditStart("")
      saver.setEditEnd("")
    } catch (err) {
      console.error("Failed to save experience", err)
      // Optional: show error to user
    }
  }

  return { saveEditExperience }
}
