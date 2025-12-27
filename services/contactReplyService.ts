export async function sendContactReply(
  contactId: number,
  replyText: string
) {
  const res = await fetch(
    "https://nati-production.up.railway.app/api/contact-reply/send/",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contact: contactId,
        reply_text: replyText,
      }),
    }
  )

  console.log(res)
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err?.message || "Failed to send reply")
  }

  return res.json()
}
