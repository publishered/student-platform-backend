import { UserConnector } from "../connectors/UserConnector"
import ApiError from "../exceptions/ApiError"
import { UserRole } from "../types"

export class UserService {
   private static instance: UserService

   private constructor() {}

   static getInstance(): UserService {
      if (!this.instance) {
         this.instance = new UserService()
      }
      return this.instance
   }

   private userConnector = UserConnector.getInstance()

   async searchUsers(searchTerm: string) {
      const users = await this.userConnector.searchUsers(searchTerm)
      const formattedUsers = users.map(user => {
         const { password, ...userData } = user
         return userData
      })
      return formattedUsers
   }

   async approveTeacher(id: string) {
      const teacher = await this.userConnector.findById(id)
   
      if (!teacher || teacher.role !== UserRole.TEACHER) {
         throw ApiError.NotFound('Teacher not found')
      }
   
      if (teacher.isApproved) {
         throw ApiError.BadRequest('Teacher is already approved')
      }
   
      await this.userConnector.approveTeacher(id)
   }

   async getPendingTeachers() {
		return await this.userConnector.getUnapprovedTeachers()
	}

   async getUserById(id: string) {
      return await this.userConnector.findById(id)
   }

   async deleteUserById(id: string) {
      await this.userConnector.deleteUserById(id)
   }

   async updateUserNames(id: string, firstName: string, lastName: string) {
      const user = await this.userConnector.findById(id)
      if (!user) {
         throw ApiError.NotFound('User not found')
      }
      await this.userConnector.updateUserNames(id, firstName, lastName)
   }

   async findByEmail(email: string) {
      return this.userConnector.findByEmail(email)
   }
}