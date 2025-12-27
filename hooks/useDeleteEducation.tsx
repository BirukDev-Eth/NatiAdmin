import { useContext } from "react";
import { AboutContext } from "@/context/about";
import { deleteEducation } from "@/services/education";
import { Education } from "@/context/about";

export function useDeleteEducation() {
    const context = useContext(AboutContext);
    if (!context) {
        throw new Error("useDeleteEducation must be used within AboutProvider");
    }
    const { educations, setEducations } = context;

    const handleDeleteEducation = async (id: number) => {
        const ok = await deleteEducation(id);
        if (ok) {
            setEducations(
                educations.filter((edu: Education) => edu.id !== id)
            );
        }
    };
    return { handleDeleteEducation };
}