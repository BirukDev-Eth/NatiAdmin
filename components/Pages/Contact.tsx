"use client"

import { useState } from "react"
import { ContactProvider } from "@/context/ContactContext"
import { useContacts } from "@/hooks/useContacts"
import { useSendContactReply } from "@/hooks/useSendContactReply"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

/* ================= INNER TABLE ================= */

function ContactTableInner() {
  const { messages, loading, error } = useContacts()
  const { sendReply, loading: sending } = useSendContactReply()

  const [selectedMessage, setSelectedMessage] = useState<any>(null)
  const [replyText, setReplyText] = useState("")
  const [open, setOpen] = useState(false)

  if (loading) {
    return <p className="p-4">Loading messages...</p>
  }

  if (error) {
    return <p className="p-4 text-red-500">{error}</p>
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Contact Messages</h1>

      {/* ================= TABLE ================= */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Subject</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {messages.map((msg) => (
            <TableRow key={msg.id}>
              <TableCell>{msg.full_name}</TableCell>
              <TableCell>{msg.email}</TableCell>
              <TableCell>{msg.subject}</TableCell>
              <TableCell>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedMessage(msg)
                    setOpen(true)
                  }}
                >
                  View Message
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* ================= DIALOG ================= */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedMessage?.subject}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="text-sm">
              <p>
                <strong>Name:</strong> {selectedMessage?.full_name}
              </p>
              <p>
                <strong>Email:</strong> {selectedMessage?.email}
              </p>
            </div>

            <div className="border rounded-md p-3 bg-muted text-sm">
              {selectedMessage?.message}
            </div>

            <Textarea
              placeholder="Write your reply..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows={4}
            />

            <Button
              className="w-full"
              disabled={sending || !replyText.trim()}
              onClick={async () => {
                if (!selectedMessage) return

                try {
                  await sendReply(selectedMessage.id, replyText)
                  setReplyText("")
                  setOpen(false)
                  alert("Reply sent successfully")
                } catch {
                  alert("Failed to send reply")
                }
              }}
            >
              {sending ? "Sending..." : "Send Reply"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/* ================= PROVIDER WRAPPER ================= */

export default function ContactTable() {
  return (
    <ContactProvider>
      <ContactTableInner />
    </ContactProvider>
  )
}
