import { updateEducation } from "@/services/education"
import { Education } from "@/context/about"
interface DataType {
    editingId: number | null
    editDegree: string
    editSchool: string
    editStart: string
    editEnd: string
}

interface SaveEducationParams {
data:DataType,
saver:{
  setEducations: (educations: Education[]) => void,
  setEditingEduId: (id: number | null) => void,
  setEditEduDegree: (degree: string) => void,
  setEditEduSchool: (school: string) => void,
  setEditEduStart: (start_date: string) => void,
  setEditEduEnd: (end_date: string) => void
},
educations: Education[]
}

export function useSaveEducation() {
    const saveEducationEdit = async ({data , saver, educations}:SaveEducationParams) => {       
        if (data.editingId === null) return
        // service expects start/end keys, context uses start_date/end_date
        const payload = {
            id:data.editingId,
            degree: data.editDegree,
            school: data.editSchool,
            start_date: data.editStart,
            end_date: data.editEnd
        }
        try {
            const savedServiceEdu = await updateEducation(data.editingId, payload)
            // convert service's Education shape to context/about Education shape
            const savedEdu: Education = {
                id: savedServiceEdu.id,
                degree: savedServiceEdu.degree,
                school: savedServiceEdu.school,
                start_date: savedServiceEdu.start_date,
                end_date: savedServiceEdu.end_date,
               
            }
            saver.setEducations(
                educations.map((edu: Education) => (edu.id === data.editingId ? savedEdu : edu))
            )
            // Clear editing state
            saver.setEditingEduId(null)
            saver.setEditEduDegree("")
            saver.setEditEduSchool("")
            saver.setEditEduStart("")
            saver.setEditEduEnd("")
        } catch (err) {
            console.error("Failed to save education", err)
            // Optional: show error to user
        }
        }
    return { saveEducationEdit }
}
