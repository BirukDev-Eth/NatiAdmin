"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { requestPasswordReset } from "@/services/tokenService";
// import { email } from "zod"

export default function TokenPage() {
  const [token, setToken] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState("")
  const router = useRouter()
 useEffect(() => {
  const emailfinal = localStorage.getItem("email") || ""; // default to empty string
  setEmail(emailfinal);
  const fetch = async () =>{
 const res = await requestPasswordReset(emailfinal);
    console.log(res.message)
    if (!token.trim()) {
      setError("Please enter your token.")
      return
    }
  }
  fetch()
}, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
     

    setLoading(true)
    try {
      // Optional: Validate token with API here
      console.log("Token entered:", token)
      // Navigate to forgetpassword page with token
      router.push(`/forgetpassword?token=${encodeURIComponent(token)}`)
    } catch (err) {
      console.error(err)
      setError("Invalid token")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Enter Reset Token</CardTitle>
          <CardDescription>Enter your password reset token</CardDescription>
        </CardHeader>

        <CardContent>
          {error && <p className="text-red-500 mb-2">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="token">Token</Label>
              <Input
                id="token"
                placeholder="Enter token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Submitting..." : "Submit Token"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
