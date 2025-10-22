import { NextFunction, Request, Response } from 'express'
import { UserService } from '../services/UserService'
import { requireUser } from '../utils/requireUser'

export class UserController {
	private service = UserService.getInstance()

	searchUsers = this.handle(async (req, res) => {
      const { query } = req
      const searchTerm = (query.query as string)?.toLowerCase()
      const users = await this.service.searchUsers(searchTerm)
      res.json(users)
   })

   approveTeacher = this.handle(async (req, res) => {
      const id = req.params.id
      await this.service.approveTeacher(id)
      res.json({ message: 'Teacher approved successfully' })
   })

   getPendingTeachers = this.handle(async (_, res) => {
		const teachers = await this.service.getPendingTeachers()
		res.status(200).json(teachers)
	})

   getMe = this.handle(async (req, res) => {
      const user = requireUser(req)

      const {firstName, lastName, isApproved} = await this.service.getUserById(user.id)

      res.status(200).json({
         id: user.id,
         role: user.role,
         email: user.email,
         firstName,
         lastName,
         isApproved,
      })
   })

   deleteUser = this.handle(async (req, res) => {
      const id = req.params.id
      await this.service.deleteUserById(id)
      res.json({ message: 'User deleted successfully' })
   })

   updateNames = this.handle(async (req, res) => {
      const user = requireUser(req)
      const { firstName, lastName } = req.body
      await this.service.updateUserNames(user.id, firstName, lastName)
      res.json({ message: 'User names updated successfully' })
   })

   private handle(
		fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
	) {
		return (req: Request, res: Response, next: NextFunction) => {
			fn(req, res, next).catch(next)
		}
	}
}
