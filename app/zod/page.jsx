import z from "zod"

export default function Home() { 
   
    let data = {
        username: 'Raffi Barzally',
        email: 'raffi.barazally@gmail.com'
    }

    let rule = z.object({
        username: z.string().min(3),
        email: z.email()
    })

    let result = rule.safeParse(data)

    console.log(result)

    if (result.success) {
        console.log("Valid username:", result.data)
    } else {
        console.error("Invalid username:", result.error)
    }
}