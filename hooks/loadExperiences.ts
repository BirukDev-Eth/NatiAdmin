// useLoadExperiences.ts
import { useEffect, useContext } from "react"
import { fetchExperiences } from "@/services/experience"
import { AboutContext } from "@/context/about"

export function useLoadExperiences() {
  const context = useContext(AboutContext)

  if (!context) {
    throw new Error("useLoadExperiences must be used within AboutProvider")
  }

  const { setExperiences } = context

  useEffect(() => {
    const loadExperiences = async () => {
      const data = await fetchExperiences()
      setExperiences(data)
    }

    loadExperiences()
  }, [setExperiences])
}
