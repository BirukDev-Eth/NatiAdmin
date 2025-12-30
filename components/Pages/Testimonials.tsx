"use client";

import Image from "next/image";
import { Quote , Edit2, Trash2 } from "lucide-react";
import { useTestimonialContext , TestimonialProvider} from "@/context/Testimonial";
import AddTestimonial from "@/components/Forms/AddTestimonial";
import { Popup } from "../Popup";

 function Testimonials() {
  const { testimonials, loading, error } = useTestimonialContext();
    const { setClose , setDeleted , setId , setName , setCompany , setImage, setPosition , setMessage , setEditing  } = useTestimonialContext();
  if (loading) {
    return <p className="text-center text-muted-foreground">Loading testimonials...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <section>
      <div className="container mx-auto px-4 relative">
          <button
        onClick={() => setClose(true)}
        className="px-4 py-2 bg-slate-500  text-white rounded-full "
      >
        +
      </button>

        <div className="grid gap-8 md:grid-cols-2 mt-3 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative rounded-2xl border p-6 shadow-sm bg-background"
            >
              {/* Quote icon */}
              <Quote className="absolute top-4 right-4 w-6 h-6 text-muted-foreground" />

              {/* Message */}
              <p className="mb-6 text-muted-foreground">
                “{testimonial.message}”
              </p>

              {/* User */}
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover bg-yellow-300"
                />

                <div className="mb-3">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.position} · {testimonial.company}
                  </p>
                </div>
              </div>
              <div className="absolute bottom-0 bg-[#ccc] rounded-md p-1 flex left-1/2 transform -translate-x-1/2 gap-5">
                <div>
                    <button className="bg-slate-700 rounded-md p-1 text-white cursor-pointer" onClick={()=>{
                        setName(testimonial.name)
                        setCompany(testimonial.company)
                        setImage(testimonial.image)
                        setPosition(testimonial.position)
                        setMessage(testimonial.message)
                        setId(testimonial.id)
                        setClose(true)
                        setEditing(true)
                    }}><Edit2 size={15}></Edit2></button>
                </div>
                <div>
                    <button className="bg-slate-700 rounded-md p-1 text-white cursor-pointer" onClick={()=>
                        {setId(testimonial.id)
                        setDeleted(true)}
                        }
                        ><Trash2 size={15}></Trash2></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <AddTestimonial/>
      <Popup></Popup>
    </section>
  );
}

export default function TestimonialsWrapper() {
    return(
        <TestimonialProvider>
        <Testimonials/>
        </TestimonialProvider>
    )
}