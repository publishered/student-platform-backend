import { AuthService } from "../services/AuthService"
import { UserService } from "../services/UserService"
import { UserRole } from "../types"

function generateRandomPassword(): string {
   const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+[]{}|;:,.<>?'
   let password = ''
   for (let i = 0; i < 10; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length)
      password += chars[randomIndex]
   }
   return password
}

(async () => {
   const userService = UserService.getInstance()
   const authService = AuthService.getInstance()
   const adminEmail = 'admin@gmail.com'
   const adminPassword = generateRandomPassword()

   const existingAdmin = await userService.findByEmail(adminEmail)
   if (!existingAdmin) {
      await authService.registerAdmin({
         email: adminEmail,
         password: adminPassword,
         role: UserRole.ADMIN,
         firstName: 'Main',
         lastName: 'Admin',
         isApproved: true,
      })
      console.log('Admin user created with email:', adminEmail, 'and password :', adminPassword)
   } else {
      console.log('Admin user already exists with email:', adminEmail)
   }
})()