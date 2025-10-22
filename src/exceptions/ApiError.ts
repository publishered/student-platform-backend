import { ZodIssue } from "zod"

export default class ApiError extends Error {
	status: number
	errors: Array<string | ZodIssue> 

	constructor(status: number, message: string, errors: Array<string | ZodIssue> = []) {
		super(message)
		this.status = status
		this.errors = errors
	}

	static Unauthorized() {
		return new ApiError(401, 'User is not authorized')
	}

	static Forbidden(message = 'Not enough rights') {
		return new ApiError(403, message)
	}

	static BadRequest(message: string, errors: Array<string | ZodIssue> = []) {
		return new ApiError(400, message, errors)
	}

	static NotFound(message = 'Resource not found') {
		return new ApiError(404, message)
	}

	static Conflict(message = 'Data conflict') {
		return new ApiError(409, message)
	}
}
