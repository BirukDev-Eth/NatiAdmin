import { useEffect, useContext } from "react";
import { fetchEducations } from "@/services/education";
import { AboutContext } from "@/context/about"; 

export function useLoadEducations() {
    const context = useContext(AboutContext);

    if (!context) {
        throw new Error("useLoadEducations must be used within AboutProvider");
    }
    const { setEducations } = context;

    useEffect(() => {
        const loadEducations = async () => {
            const data = await fetchEducations();
           const datefinal = data.map((edu) => ({
  ...edu,
  // Only add start_date if it doesn't exist (fallback from old 'start')
  start_date: edu.start_date  || "",
  end_date: edu.end_date  || "",
}));

            setEducations(datefinal);
        };
        loadEducations();
    }, [setEducations]);
}