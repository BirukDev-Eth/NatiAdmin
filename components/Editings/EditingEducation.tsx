"use client"

import { useContext } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AboutContext } from "@/context/about"
import { useSaveEducation } from "@/hooks/useSaveEducation"
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid"

export const EditingEducation = () => {
  const context = useContext(AboutContext)
  if (!context) throw new Error("EditingEducation must be used within AboutProvider")

  const {
    editEduStart,
    setEditEduStart,
    editEduEnd,
    setEditEduEnd,
    editEduDegree,
    setEditEduDegree,
    editEduSchool,
    setEditEduSchool,
    setEditingEduId,
    educations,
    setEducations,
    editingEduId,
  } = context

  const { saveEducationEdit } = useSaveEducation()

  const saveEdit = async () => {
    if (editingEduId === null) return
    await saveEducationEdit({
      data: {
        editingId: editingEduId,
        editDegree: editEduDegree,
        editSchool: editEduSchool,
        editStart: editEduStart,
        editEnd: editEduEnd,
      },
      saver: {
        setEducations,
        setEditingEduId,
        setEditEduDegree,
        setEditEduSchool,
        setEditEduStart,
        setEditEduEnd,
      },
      educations,
    })
  }

  return (
    <div className="space-y-2">
      <Input type="date" value={editEduStart} onChange={(e:React.ChangeEvent<HTMLInputElement>) => setEditEduStart(e.target.value)} />
      <Input type="date" value={editEduEnd} onChange={(e:React.ChangeEvent<HTMLInputElement>) => setEditEduEnd(e.target.value)} />
      <Input value={editEduDegree} onChange={(e:React.ChangeEvent<HTMLInputElement>) => setEditEduDegree(e.target.value)} />
      <Input value={editEduSchool} onChange={(e:React.ChangeEvent<HTMLInputElement>) => setEditEduSchool(e.target.value)} />

      <div className="flex gap-3 mb-3">
        <Button onClick={saveEdit} className="bg-[#ccc] rounded-full h-8 w-8">
          <CheckCircleIcon className="w-6 h-6 text-slate-800" />
        </Button>

        <Button onClick={() => setEditingEduId(null)} className="bg-[#ccc] rounded-full h-8 w-8">
          <XCircleIcon className="w-6 h-6 text-slate-800" />
        </Button>
      </div>
    </div>
  )
}
