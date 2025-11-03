/**
 * Logger configuration using Winston
 * Provides structured logging with different levels for development and production
 */

import winston from 'winston'
import { env } from './env'

const { combine, timestamp, printf, colorize, errors } =
	winston.format

/**
 * Custom log format
 */
const logFormat = printf(
	({ level, message, timestamp, stack }) => {
		if (stack) {
			return `${timestamp} [${level}]: ${message}\n${stack}`
		}
		return `${timestamp} [${level}]: ${message}`
	}
)

/**
 * Console format for development
 */
const consoleFormat = combine(
	colorize(),
	timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
	errors({ stack: true }),
	logFormat
)

/**
 * File format for production
 */
const fileFormat = combine(
	timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
	errors({ stack: true }),
	logFormat
)

/**
 * Winston logger instance
 */
export const logger = winston.createLogger({
	level: env.logLevel,
	format: fileFormat,
	defaultMeta: { service: 'notetaker-api' },
	transports: [
		new winston.transports.File({
			filename: 'logs/error.log',
			level: 'error',
		}),
		new winston.transports.File({
			filename: 'logs/combined.log',
		}),
	],
})

// Add console transport for non-production environments
if (env.nodeEnv !== 'production') {
	logger.add(
		new winston.transports.Console({
			format: consoleFormat,
		})
	)
}

export default logger
