import { Request, Response, NextFunction } from 'express'
import { logger } from '../config/logger'

/**
 * Custom error class for application errors
 */
export class AppError extends Error {
	public statusCode: number
	public isOperational: boolean

	constructor(
		message: string,
		statusCode: number = 500,
		isOperational: boolean = true
	) {
		super(message)
		this.statusCode = statusCode
		this.isOperational = isOperational
		Error.captureStackTrace(this, this.constructor)
	}
}

/**
 * Global error handling middleware
 */
export const errorHandler = (
	err: Error | AppError,
	req: Request,
	res: Response,
	_next: NextFunction
): void => {
	if (err instanceof AppError) {
		logger.error({
			message: err.message,
			statusCode: err.statusCode,
			stack: err.stack,
			path: req.path,
			method: req.method,
		})

		res.status(err.statusCode).json({
			success: false,
			message: err.message,
			...(process.env.NODE_ENV === 'development' && {
				stack: err.stack,
			}),
			timestamp: new Date().toISOString(),
		})
		return
	}

	// Handle unexpected errors
	logger.error({
		message: err.message,
		stack: err.stack,
		path: req.path,
		method: req.method,
	})

	res.status(500).json({
		success: false,
		message:
			process.env.NODE_ENV === 'production'
				? 'Internal server error'
				: err.message,
		timestamp: new Date().toISOString(),
	})
}
