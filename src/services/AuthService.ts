import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { RefreshTokenConnector } from '../connectors/RefreshTokenConnector'
import { UserConnector } from '../connectors/UserConnector'
import ApiError from '../exceptions/ApiError'
import { CreateUserInput, JwtPayload, UserRole } from '../types'
import { hashPassword } from '../utils/hashPassword'

export class AuthService {
   private static instance: AuthService

   private constructor() {}

   static getInstance(): AuthService {
      if (!this.instance) {
         this.instance = new AuthService()
      }
      return this.instance
   }

	private userConnector = UserConnector.getInstance()
	private refreshTokenConnector = RefreshTokenConnector.getInstance()

	async registerStudent(data: CreateUserInput) {
		return this.registerUser({ ...data, isApproved: true }, UserRole.STUDENT)
	}

	async registerTeacher(data: CreateUserInput) {
		return this.registerUser({ ...data, isApproved: false }, UserRole.TEACHER)
	}

   async registerAdmin(data: CreateUserInput) {
		return this.registerUser({ ...data, isApproved: true }, UserRole.ADMIN)
	}

	private async registerUser(data: CreateUserInput, role: UserRole) {
		const existing = await this.userConnector.findByEmail(data.email)
		if (existing) throw ApiError.Conflict('Користувач з таким email вже існує')

		const password = await hashPassword(data.password)
		return this.userConnector.create({ ...data, password, role })
	}

   async registerAndLogin(data: CreateUserInput) {
      const { role, email, password } = data

      let user
      if (role === UserRole.STUDENT) {
         user = await this.registerStudent(data)
      } else if (role === UserRole.TEACHER) {
         user = await this.registerTeacher(data)
      } else {
         throw ApiError.BadRequest('Невідома роль користувача')
      }

      const { accessToken, refreshToken } = await this.login(email, password)
      return { user, accessToken, refreshToken }
   }

	async login(email: string, password: string) {
		const user = await this.validateUser(email, password)
		this.checkAccess(user)

		return this.issueTokens(user.id, user.email, user.role as UserRole)
	}

	private async validateUser(email: string, password: string) {
		const user = await this.userConnector.findByEmail(email)
		if (!user) throw ApiError.Unauthorized()

		const isValid = await bcrypt.compare(password, user.password)
		if (!isValid) throw ApiError.Unauthorized()

		return user
	}

	private checkAccess(user: any) {
		if (user.role === UserRole.TEACHER && !user.isApproved) {
			throw ApiError.Forbidden('Вам потрібно підтвердити акаунт')
		}
	}

	private async issueTokens(id: string, email: string, role: UserRole) {
		const payload: JwtPayload = { id, email, role }
		const accessToken = this.generateAccessToken(payload)
		const refreshToken = this.generateRefreshToken(payload)

		await this.refreshTokenConnector.create(id, refreshToken)
		return { accessToken, refreshToken }
	}

	async refresh(refreshToken: string) {
		const found = await this.refreshTokenConnector.find(refreshToken)
		if (!found) throw ApiError.Unauthorized()

		const payload = jwt.verify(
			refreshToken,
			process.env.JWT_REFRESH_SECRET!
		) as JwtPayload

      const { exp, iat, ...cleanPayload } = payload as JwtPayload & {
         exp?: number
         iat?: number
      }

		return this.generateAccessToken(cleanPayload)
	}

	async logout(refreshToken: string) {
		await this.refreshTokenConnector.delete(refreshToken)
	}

	private generateAccessToken(payload: JwtPayload) {
		return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: '15m' })
	}

	private generateRefreshToken(payload: JwtPayload) {
		return jwt.sign(payload, process.env.JWT_REFRESH_SECRET!, { expiresIn: '30d' })
	}
}
