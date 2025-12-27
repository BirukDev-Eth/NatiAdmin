import { useContext } from "react"
import { AboutContext } from "@/context/about"
import { deleteExperience } from "@/services/experience"
import { Experience } from "@/context/about"

export function useDeleteExperience() {
  const context = useContext(AboutContext)

  if (!context) {
    throw new Error("useDeleteExperience must be used within AboutProvider")
  }

  const { experiences, setExperiences } = context

  const handleDeleteExperience = async (id: number) => {
    const ok = await deleteExperience(id)
    if (ok) {
      setExperiences(
        experiences.filter((exp: Experience) => exp.id !== id)
      )
    }
  }

  return { handleDeleteExperience }
}
