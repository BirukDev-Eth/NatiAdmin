import { Suspense } from "react"
import ForgetPasswordClient from "./ForgetPasswordClient"

export default function Page() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <ForgetPasswordClient />
    </Suspense>
  )
}
