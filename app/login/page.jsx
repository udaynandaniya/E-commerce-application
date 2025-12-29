"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"
import { loginStart, loginSuccess, loginFailure } from "@/lib/slices/authSlice"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const dispatch = useDispatch()
  const router = useRouter()
  const { loading, error } = useSelector((state) => state.auth)

  const handleLogin = async (e) => {
    e.preventDefault()
    dispatch(loginStart())

    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem("token", data.token)
        localStorage.setItem("user", JSON.stringify(data))

        dispatch(loginSuccess({ user: data, token: data.token }))
        router.push("/home")
      } else {
        dispatch(loginFailure(data.message || "Login failed"))
      }
    } catch (err) {
      dispatch(loginFailure("Network error. Please try again."))
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/30">
      <div className="w-full max-w-md p-8 bg-card rounded-lg shadow-lg border border-border">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-input rounded-md bg-background"
              placeholder="emilys"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-input rounded-md bg-background"
              placeholder="emilyspass"
              required
            />
          </div>

          <div>
            You can visit this link and find credetials : https://dummyjson.com/users
          </div>
          <div>
            As of now use <br /> Username : emilys <br /> Password : emilypass
          </div>
          <Button type="submit" className="w-full" >Login
          </Button>
        </form>

      </div>
    </div>
  )
}
