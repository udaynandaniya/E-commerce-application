"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useDispatch } from "react-redux"
import { loadUserFromStorage } from "@/lib/slices/authSlice"

export default function Page() {
  const router = useRouter()
  const dispatch = useDispatch()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const user = localStorage.getItem("user")

    if (token && user) {
      dispatch(loadUserFromStorage({ token, user: JSON.parse(user) }))
      router.push("/home")
    } else {
      router.push("/login")
    }
  }, [router, dispatch])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-muted-foreground">Loading...</p>
    </div>
  )
}
