"use client"

import { useContext } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AboutContext } from "@/context/about"
import { useAddExperience } from "@/hooks/handleAddExperience"

export const AddExperaince = () => {
  const context = useContext(AboutContext)
  if (!context) {
    throw new Error("AddExperaince must be used within AboutProvider")
  }

  const {
    expStart,
    setExpStart,
    expEnd,
    setExpEnd,
    expRole,
    setExpRole,
    expCompany,
    setExpCompany,
    experiences,
    setExperiences,
  } = context

  // Initialize hook
  const { addNewExperience } = useAddExperience({
    experiences,
    saver: { setExperiences, setExpStart, setExpEnd, setExpRole, setExpCompany },
  })

  return (
    <div className="border p-4 mb-0 rounded-lg bg-background shadow-sm">
      <h2 className="text-xl font-bold mb-4">Experience</h2>

      <div className="space-y-2">
        <Input type="date" value={expStart} onChange={(e) => setExpStart(e.target.value)} />
        <Input type="date" value={expEnd} onChange={(e) => setExpEnd(e.target.value)} />
        <Input value={expRole} onChange={(e) => setExpRole(e.target.value)} />
        <Input value={expCompany} onChange={(e) => setExpCompany(e.target.value)} />

        <Button
          onClick={() =>
            addNewExperience({ start: expStart, end: expEnd, role: expRole, company: expCompany })
          }
        >
          Add Experience
        </Button>
      </div>
    </div>
  )
}
