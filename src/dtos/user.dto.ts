import {z} from 'zod'


export const createUserSchema = z.object({
    username:z.string().trim().min(5, "Username must be at least 5 characters long").max(20, "Username must be at most 20 characters long"),
    email:z.email(),
    role:z.enum(["user", "admin"]).default("user"),
})

export type CreateUserDto = z.infer<typeof createUserSchema>

