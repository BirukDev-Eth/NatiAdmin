"use client"

import { useState } from "react"
import { sendContactReply } from "@/services/contactReplyService"

export function useSendContactReply() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendReply = async (contactId: number, text: string) => {
    setLoading(true)
    setError(null)

    try {
      await sendContactReply(contactId, text)
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {
    sendReply,
    loading,
    error,
  }
}
