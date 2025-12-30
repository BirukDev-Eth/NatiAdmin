"use client"

import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import Projects from "@/components/Pages/Projects"
import  Contact  from "@/components/Pages/Contact"
import  About  from "@/components/Pages/About"
import Testimonial from "@/components/Pages/Testimonials"

export default function Admin() {
  const [selectedMenu, setSelectedMenu] = useState("Projects")

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar selectedMenu={selectedMenu} setSelectedMenu={setSelectedMenu} />

      {/* Right content */}
      <main className="flex-1 p-6 bg-muted overflow-auto">
        {selectedMenu === "Projects" && <Projects />}
        {selectedMenu === "Contact" && <Contact/>}
        {selectedMenu === "About" && <About/>} 
        {selectedMenu === "Testimonials" && <Testimonial/>} 
      </main>
    </div>
  )
}
