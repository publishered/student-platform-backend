import type { NextFunction, Request, Response } from 'express'
import ApiError from '../exceptions/ApiError'

export default function errorHandler(
	err: Error,
	_: Request,
	res: Response,
	__: NextFunction
) {
	console.error('Error:', err)

	if (err instanceof ApiError) {
		const { status, message, errors } = err
		res.status(status).json({ message, errors })
		return
	}

	res.status(500).json({ message: 'Внутрішня помилка серверу' })
	return
}