"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { fetchContactMessages, ContactMessage } from "@/services/contactService"

interface ContactContextType {
  messages: ContactMessage[]
  loading: boolean
  error: string | null
}

const ContactContext = createContext<ContactContextType | null>(null)

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const data = await fetchContactMessages()
        setMessages(data)
      } catch (err) {
        setError("Failed to load messages")
      } finally {
        setLoading(false)
      }
    }

    loadMessages()
  }, [])

  return (
    <ContactContext.Provider value={{ messages, loading, error }}>
      {children}
    </ContactContext.Provider>
  )
}

export function useContactContext() {
  const context = useContext(ContactContext)
  if (!context) {
    throw new Error("useContactContext must be used within ContactProvider")
  }
  return context
}
