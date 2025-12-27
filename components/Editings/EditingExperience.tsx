"use client"

import { useContext } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid"
import { AboutContext } from "@/context/about"
import { useSaveExperience } from "@/hooks/useSaveExperience"

export const EditingExperience = () => {
  const context = useContext(AboutContext)
  if (!context) {
    throw new Error("EditingExperience must be used within AboutProvider")
  }

  const {
    editStart,
    setEditStart,
    editEnd,
    setEditEnd,
    editRole,
    setEditRole,
    editCompany,
    setEditCompany,
    setEditingId,
    experiences,
    setExperiences,
    editingId,
  } = context

  // Call hook at top level
  const { saveEditExperience } = useSaveExperience()

  const saveEdit = async () => {
    if (editingId === null) return

    await saveEditExperience({
      data: {
        editingId,
        editStart,
        editEnd,
        editRole,
        editCompany,
      },
      saver: {
        setExperiences,
        setEditingId,
        setEditStart,
        setEditEnd,
        setEditRole,
        setEditCompany,
      },
      experiences,
    })
  }

  return (
    <div className="space-y-2">
      <Input
        type="date"
        value={editStart}
        onChange={(e) => setEditStart(e.target.value)}
      />
      <Input
        type="date"
        value={editEnd}
        onChange={(e) => setEditEnd(e.target.value)}
      />
      <Input
        value={editRole}
        onChange={(e) => setEditRole(e.target.value)}
      />
      <Input
        value={editCompany}
        onChange={(e) => setEditCompany(e.target.value)}
      />

      <div className="flex gap-3 mb-3">
        <Button
          onClick={saveEdit}
          className="bg-[#ccc] rounded-full h-8 w-8"
        >
          <CheckCircleIcon className="w-6 h-6 text-slate-800" />
        </Button>

        <Button
          onClick={() => setEditingId(null)}
          className="bg-[#ccc] rounded-full h-8 w-8"
        >
          <XCircleIcon className="w-6 h-6 text-slate-800" />
        </Button>
      </div>
    </div>
  )
}
