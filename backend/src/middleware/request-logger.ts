import { Request, Response, NextFunction } from 'express'
import { logger } from '../config/logger'

/**
 * Request logging middleware
 * Logs incoming requests with method, path, and response time
 */
export const requestLogger = (
	req: Request,
	res: Response,
	next: NextFunction
): void => {
	const startTime = Date.now()

	res.on('finish', () => {
		const duration = Date.now() - startTime
		const logData = {
			method: req.method,
			path: req.path,
			statusCode: res.statusCode,
			duration: `${duration}ms`,
			ip: req.ip,
		}

		if (res.statusCode >= 400) {
			logger.warn(logData)
		} else {
			logger.info(logData)
		}
	})

	next()
}
