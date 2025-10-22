import { NextFunction, Request, Response } from 'express'
import { ZodTypeAny } from 'zod'
import ApiError from '../exceptions/ApiError'

const validate = (schema: ZodTypeAny) => {
	return (req: Request, _: Response, next: NextFunction): void => {
		const result = schema.safeParse({ body: req.body })

		if (!result.success) {
         throw ApiError.BadRequest('Ошибка валидации', result.error.issues)
		}

		next()
	}
}

export default validate
