import { NextFunction, Request, Response } from 'express'
import ApiError from '../exceptions/ApiError'
import { AuthService } from '../services/AuthService'

export class AuthController {
	private authService: AuthService

	constructor() {
		this.authService = AuthService.getInstance()
	}

	register = this.handle(async (req, res) => {
	   const { accessToken, refreshToken } = await this.authService.registerAndLogin(req.body)

      this.sendAuthTokenResponse(res, accessToken, refreshToken)
   })

	login = this.handle(async (req, res) => {
		const { email, password } = req.body
		const { accessToken, refreshToken } = await this.authService.login(email, password)

		this.sendAuthTokenResponse(res, accessToken, refreshToken)
	})

	refresh = this.handle(async (req, res) => {
		const token = req.cookies.refreshToken
      
      if (!token) {
         throw ApiError.Unauthorized()
      }

		const accessToken = await this.authService.refresh(token)
		res.json({ accessToken })
	})

	logout = this.handle(async (req, res) => {
		const token = req.cookies.refreshToken

      if (!token) {
         throw ApiError.Unauthorized()
      }

		await this.authService.logout(token)
		res.clearCookie('refreshToken').json({ message: 'You have logged out' })
	})

   private sendAuthTokenResponse(res: Response, accessToken: string, refreshToken: string, user?: any) {
      res.cookie('refreshToken', refreshToken, {
         httpOnly: true,
         secure: false, // Встановити true, якщо використовуєте HTTPS
         sameSite: 'strict',
         maxAge: 7 * 24 * 60 * 60 * 1000, // 7 днів
      })

      const responseBody: any = { accessToken }
      if (user) responseBody.user = user

      res.status(201).json(responseBody)
   }

	private handle(
		fn: (req: Request, res: Response, next: NextFunction) => Promise<void>
	) {
		return (req: Request, res: Response, next: NextFunction) => {
			fn(req, res, next).catch(next)
		}
	}
}
