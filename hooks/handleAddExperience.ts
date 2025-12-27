import { Experience } from "@/context/about"
import { addExperience } from "@/services/experience"

interface ExperienceData {
  start: string
  end: string
  role: string
  company: string
}

interface AddExperienceParams {
  saver: {
    setExperiences: (experiences: Experience[]) => void
    setExpStart: (start: string) => void
    setExpEnd: (end: string) => void
    setExpRole: (role: string) => void
    setExpCompany: (company: string) => void
  }
  experiences: Experience[]
}

export function useAddExperience({ saver, experiences }: AddExperienceParams) {
  const addNewExperience = async ({ start, end, role, company }: ExperienceData) => {
    if (!start || !end || !role || !company) return

    const newExp = { start_date: start, end_date: end, role, company }
    try {
      const savedExp: Experience = await addExperience(newExp)
      saver.setExperiences([...experiences, savedExp])
      
      // Clear form fields
      saver.setExpStart("")
      saver.setExpEnd("")
      saver.setExpRole("")
      saver.setExpCompany("")
    } catch (err) {
      console.error("Failed to add experience", err)
    }
  }

  return { addNewExperience }
}
