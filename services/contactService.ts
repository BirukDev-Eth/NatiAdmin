export interface ContactMessage {
  id: number
  full_name: string
  email: string
  subject: string
  message: string
  is_read: boolean
  created_at: string
}

const API_URL = "https://nati-production.up.railway.app/api/contacts/"

export async function fetchContactMessages(): Promise<ContactMessage[]> {
  const res = await fetch(API_URL, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })

  if (!res.ok) {
    throw new Error("Failed to fetch contact messages")
  }

  return res.json()
}
