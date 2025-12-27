"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

interface Project {
  id?: number
  name: string
  type: string
  link: string
  image: string
}

const CLOUD_NAME = "drpuygxkj"
const UPLOAD_PRESET = "nati_portifolio"

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [name, setName] = useState("")
  const [type, setType] = useState("")
  const [link, setLink] = useState("")
  const [image, setImage] = useState("")
  const [uploading, setUploading] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [token, setToken] = useState<string | null>(null);
   const API_URL = "https://nati-production.up.railway.app/api/project/"
  useEffect(() => {
  const tokenget = localStorage.getItem("token") // your user token
  setToken(tokenget)
 
  }, [])
  // Fetch all projects
  const fetchProjects = async () => {
    const res = await fetch(API_URL, {
      headers: { Authorization: `Token ${token}` },
    })
    const data = await res.json()
    setProjects(data)
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  // Upload image to Cloudinary
  const handleImageUpload = async (file: File) => {
    setUploading(true)
    const formData = new FormData()
    formData.append("file", file)
    formData.append("upload_preset", UPLOAD_PRESET)

    const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: formData,
    })

    const data = await res.json()
    setImage(data.secure_url)
    setUploading(false)
  }

  // Add or update project
  const handleSaveProject = async () => {
    if (!image) return

    const projectData = { name, type, link, image }
    const method = editingId ? "PUT" : "POST"
    const url = editingId ? `${API_URL}${editingId}/` : API_URL

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify(projectData),
    })

    const data = await res.json()
    if (res.ok) {
      setEditingId(null)
      setName("")
      setType("")
      setLink("")
      setImage("")
      fetchProjects() // refresh list
    } else {
      console.error(data)
      alert("Error saving project")
    }
  }

  // Delete project
  const handleDeleteProject = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return

    const res = await fetch(`${API_URL}${id}/`, {
      method: "DELETE",
      headers: { Authorization: `Token ${token}` },
    })

    if (res.ok) {
      setProjects(projects.filter((p) => p.id !== id))
    } else {
      alert("Error deleting project")
    }
  }

  // Edit project
  const handleEditProject = (project: Project) => {
    setEditingId(project.id || null)
    setName(project.name)
    setType(project.type)
    setLink(project.link)
    setImage(project.image)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Projects</h1>

      <Dialog>
        <DialogTrigger asChild>
          <Button>{editingId ? "Edit Project" : "Add Project"}</Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit Project" : "Add New Project"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 mt-2">
            <div>
              <Label>Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div>
              <Label>Type</Label>
              <Input value={type} onChange={(e) => setType(e.target.value)} />
            </div>

            <div>
              <Label>Link</Label>
              <Input value={link} onChange={(e) => setLink(e.target.value)} />
            </div>

            <div>
              <Label>Project Image</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files && handleImageUpload(e.target.files[0])}
              />
              {uploading && <p className="text-sm text-muted-foreground">Uploading...</p>}
            </div>

            <Button onClick={handleSaveProject} className="w-full" disabled={!image}>
              {editingId ? "Update Project" : "Add Project"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Display Projects */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-4">
        {projects.map((project) => (
          <div key={project.id} className="border rounded-lg p-4 shadow-sm bg-background">
            {project.image && (
              <img src={project.image} alt={project.name} className="w-full h-32 object-cover rounded mb-2" />
            )}
            <h2 className="font-bold">{project.name}</h2>
            <p className="text-sm text-muted-foreground">{project.type}</p>
            <a href={project.link} target="_blank" className="text-blue-500 underline text-sm">
              Visit
            </a>
            <div className="mt-2 flex gap-2">
              <Button onClick={() => handleEditProject(project)}>Edit</Button>
              <Button variant="destructive" onClick={() => handleDeleteProject(project.id!)}>
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
