'use client'

import z from "zod"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  let usernameValue = ""
  let emailValue = ""

  function username(e) {
    usernameValue = e.target.value
  }

  function email(e) {
    emailValue = e.target.value
  }

  function submit(e) {
    e.preventDefault()

    let data = {
      username: usernameValue,
      email: emailValue,
    }

    let rule = z.object({
      username: z.string().min(4, "Minimal 4 karakter"),
      email: z.string().email("Format email salah"),
    })

    let result = rule.safeParse(data)

    if (result.success) {
      console.log("Login success:", result.data)
    } else {
      console.log("Login error:", result.error.errors)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Login with your username and email
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="grid gap-6">
            <div className="grid gap-3">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter username"
                onChange={username}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                onChange={email}
              />
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
