import { NextFunction, Request, Response } from 'express'
import ApiError from '../exceptions/ApiError'
import { UserRole } from '../types'

export const requireRoles = (allowedRoles?: UserRole[]) => {
   return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
      try {
         const user = req.user
         console.log('User in requireRoles middleware:', user)
         if (allowedRoles && !Object.values(allowedRoles).includes(req.user.role as UserRole)) {
            throw ApiError.Forbidden()
         }

         next()
      } catch (error: any) {
         res.status(401).json({ message: 'Невалідний токен або користувач не авторизований або недостатньо прав' })
      }
   }
}
