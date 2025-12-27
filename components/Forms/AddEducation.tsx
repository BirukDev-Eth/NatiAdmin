"use client"

import { useContext } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AboutContext } from "@/context/about"
import {useAddEducation} from "@/hooks/useAddEducation"

export const AddEducation = () => {
  const context = useContext(AboutContext)

  if (!context) {
    throw new Error("AddEducation must be used within AboutProvider")
  }

  const {
    eduStart,
    setEduStart,
    eduEnd,
    setEduEnd,
    eduDegree,
    setEduDegree,
    eduSchool,
    setEduSchool,
    educations,
    setEducations,
  } = context

const { addNewEducation } = useAddEducation({
  educations,
  saver: { setEducations, setEduStart, setEduEnd, setEduDegree, setEduSchool },
})
  return (
    <div className="border p-4 rounded-lg bg-background shadow-sm">
      <h2 className="text-xl font-bold mb-4">Education</h2>

      <div className="space-y-2">
        <Input
          placeholder="Start Date"
          type="date"
          value={eduStart}
          onChange={(e) => setEduStart(e.target.value)}
        />
        <Input
          placeholder="End Date"
          type="date"
          value={eduEnd}
          onChange={(e) => setEduEnd(e.target.value)}
        />
        <Input
          placeholder="Degree"
          value={eduDegree}
          onChange={(e) => setEduDegree(e.target.value)}
        />
        <Input
          placeholder="School"
          value={eduSchool}
          onChange={(e) => setEduSchool(e.target.value)}
        />

        <Button onClick={() => 
          addNewEducation({
            start_date: eduStart,
            end_date: eduEnd,
            degree: eduDegree,
            school: eduSchool
          })
          }>
          Add Education
        </Button>
      </div>
    </div>
  )
}
