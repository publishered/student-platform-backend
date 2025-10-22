import { z } from 'zod'

export const userRegisterSchema = z.object({
   body: z.object({
      email: z.string().email(),
      password: z.string().min(6),
      firstName: z.string().min(2),
      lastName: z.string().min(2),
      role: z.enum(['student', 'teacher'])
   }),
})

export const userLoginSchema = z.object({
   body: z.object({
      email: z.string().email(),
      password: z.string().min(6),
   }),
})