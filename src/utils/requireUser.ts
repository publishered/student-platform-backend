import { Request } from 'express'
import ApiError from '../exceptions/ApiError'
import { User } from '../types'

export function requireUser(req: Request): User {
	if (!req.user) {
      throw ApiError.BadRequest('User not found in request')
	}

	return req.user
}
