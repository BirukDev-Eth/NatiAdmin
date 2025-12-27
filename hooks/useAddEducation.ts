import { Education } from "@/context/about";
import { addEducation } from "@/services/education";

interface EducationData {
    start_date: string;
    end_date: string;
    degree: string;
    school: string;
}
interface AddEducationParams {
    saver: {
        setEducations: (educations: Education[]) => void;
        setEduStart: (start_date: string) => void;
        setEduEnd: (end_date: string) => void;
        setEduDegree: (degree: string) => void;
        setEduSchool: (school: string) => void;
    };
    educations: Education[];
}
export function useAddEducation({ saver, educations }: AddEducationParams) {
    const addNewEducation = async ({ start_date, end_date, degree, school }: EducationData) => {
        if (!start_date || !end_date || !degree || !school) return;   
        const newEdu = { start_date, end_date, degree, school };
        try {
            const savedEdu: Education = await addEducation(newEdu);
            saver.setEducations([...educations, savedEdu]);
            // Clear form fields
            saver.setEduStart("");
            saver.setEduEnd("");
            saver.setEduDegree("");
            saver.setEduSchool("");
        } catch (err) {
            console.error("Failed to add education", err);
        }
    };
    return { addNewEducation };
}
