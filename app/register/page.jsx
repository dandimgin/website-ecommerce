'use client'

import z from "zod"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function RegisterPage() {
  let usernameValue = ""
  let emailValue = ""
  let passwordValue = ""

  function username(e) {
    usernameValue = e.target.value
  }

  function email(e) {
    emailValue = e.target.value
  }

  function password(e) {
    passwordValue = e.target.value
  }

  function submit(e) {
    e.preventDefault()

    let data = {
      username: usernameValue,
      email: emailValue,
      password: passwordValue,
    }

    let rule = z.object({
      username: z.string().min(4, "Minimal 4 karakter"),
      email: z.string().email("Format email salah"),
      password: z.string().min(6, "Minimal 6 karakter"),
    })

    let result = rule.safeParse(data)

    if (result.success) {
      console.log("Register success:", result.data)
    } else {
      console.log("Register error:", result.error.errors)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create an account</CardTitle>
          <CardDescription>
            Register with your username, email and password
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
            <div className="grid gap-3">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                onChange={password}
              />
            </div>
            <Button type="submit" className="w-full">
              Register
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
