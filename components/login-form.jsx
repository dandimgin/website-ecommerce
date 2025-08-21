"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import z from "zod"

export function LoginForm({ className, ...props }) {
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
      username: z.string().min(4),
      email: z.string().email("Invalid email format"),
    })

    let result = rule.safeParse(data)

    console.log(result)

    if (result.success) {
      console.log("Valid data:", result.data)
    } else {
      console.log("Validation error:", result.error.errors)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Login with your username and email
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit}>
            <div className="grid gap-6">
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
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
