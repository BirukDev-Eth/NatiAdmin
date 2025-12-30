"use client"
import React, {createContext, useContext, useEffect , useState} from "react";
import {fetchTestimonies} from "@/services/testimonies"
export interface Testimonial {
    id:number,
    message:string,
    position:string,
    company:string,
    name:string,
    image:string,
}
interface TestimonialContextType {
    testimonials: Testimonial[];
    loading: boolean;
    error: string | null;
    close:boolean;
    setClose:React.Dispatch<React.SetStateAction<boolean>>;
    deleted:boolean;
    setDeleted:React.Dispatch<React.SetStateAction<boolean>>;
    name:string;
    message:string;
    position:string;
    company:string;
    image:string;
    setName:React.Dispatch<React.SetStateAction<string>>;
    setMessage:React.Dispatch<React.SetStateAction<string>>;
    setPosition:React.Dispatch<React.SetStateAction<string>>;
    setCompany:React.Dispatch<React.SetStateAction<string>>;
    setImage:React.Dispatch<React.SetStateAction<string>>;
    id:number;
    editing:boolean;
    setEditing:React.Dispatch<React.SetStateAction<boolean>>;
    setId: React.Dispatch<React.SetStateAction<number>>;
}

const TestimonialContext = createContext<TestimonialContextType | null>(null);

export function TestimonialProvider({ children }: { children: React.ReactNode }) {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [close,setClose]=useState(false);
    const [deleted, setDeleted]= useState<boolean>(false);
    const [message, setMessage] = useState("");
    const [name, setName] = useState("");
    const [position, setPosition] = useState("");
    const [company, setCompany] = useState("");
    const [image, setImage] = useState("");
    const [id , setId] = useState<number>(0);
    const [editing , setEditing] = useState<boolean>(false)
    useEffect(() => {
        const loadTestimonials = async () => {
            try {
              const result = await fetchTestimonies();
              console.log(result)
       setTestimonials(result)


            }
            catch (err) {
                setError("Failed to load testimonials");
            }
            finally {
                setLoading(false);
            }
        };
        loadTestimonials();
    }, []);
    return (
        <TestimonialContext.Provider value={{ testimonials, loading, error,close, setClose, deleted, setDeleted , name , setName, message , setMessage , position , setCompany , setPosition , setImage , company , image , setId , id, editing , setEditing  }}>
            {children}
        </TestimonialContext.Provider>
    );
}

export function useTestimonialContext() {
    const context = useContext(TestimonialContext);
    if (!context) {
        throw new Error("useTestimonialContext must be used within TestimonialProvider");
    }
    return context;
}