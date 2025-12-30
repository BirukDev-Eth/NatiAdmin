"use client";

import { useState, FormEvent } from "react";
import { Testimonial  } from "@/context/Testimonial";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useTestimonialContext } from "@/context/Testimonial";
import {uploadProfileImage} from "@/services/cloudinary"
import {addTestimony, updateTestimony} from "@/services/testimonies"
export default function AddTestimonial() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const {close , setClose , setName , name , message , company , position , setPosition , setImage , setCompany , image , setMessage , id , setId , editing , setEditing} = useTestimonialContext();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!message || !name) return;

    const newTestimonial = {
      id: testimonials.length + 1,
      message,
      name,
      position,
      company,
      image: image || "https://randomuser.me/api/portraits/lego/1.jpg", // default image
    };

    setTestimonials([...testimonials, newTestimonial]);
    if(!editing){
    const result = await addTestimony(newTestimonial)
    console.log(result)
    }
    else{
        const result = await updateTestimony(id , newTestimonial)
        setEditing(false)
    console.log(result)  
    }
    // reset form
    setMessage("");
    setName("");
    setPosition("");
    setCompany("");
    setImage("");
    setId(0)
  };
 const handleImageUpload = async (file: File) => {
  if (!file) return;
  const uploadedUrl = await uploadProfileImage(file); // your Cloudinary function
  console.log(uploadedUrl)
  setImage(uploadedUrl);
};

  return (
    close && <div className="absolute inset-0 bg-slate-900/50 flex items-center">
        <button className="text-white font-cursive top-0 right-10 absolute text-2xl" onClick={()=>setClose(false)}>&times;</button>
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md space-y-4"
    >
      <h3 className="text-xl font-semibold">Add Testimonial</h3>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your testimonial"
          required
        />
      </div>

      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          required
        />
      </div>

      <div>
        <Label htmlFor="position">Position</Label>
        <Input
          id="position"
          type="text"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          placeholder="Your position"
        />
      </div>

      <div>
        <Label htmlFor="company">Company</Label>
        <Input
          id="company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company name"
        />
      </div>

      <div>
        <Label htmlFor="image">Image URL</Label>
<Input
  id="image"
  type="file"
  onChange={(e) => handleImageUpload(e.target.files?.[0] as File)}
/>

      </div>

     {id ? <Button type="submit" className="w-full mt-2">
        Edit Testimonial
      </Button>:<Button type="submit" className="w-full mt-2">
        Add Testimonial
      </Button> } 
    </form>
    </div>
  );
}
