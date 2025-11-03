import { PrismaClient } from '@prisma/client'
import { logger } from '../config/logger'

/**
 * Prisma client singleton instance
 * Prevents multiple instances of PrismaClient in development
 */
declare global {
	// eslint-disable-next-line no-var
	var prisma: PrismaClient | undefined
}

/**
 * Creates or returns existing Prisma client instance
 * In development, uses global variable to prevent multiple instances
 * In production, creates a new instance
 */
export const prisma =
	globalThis.prisma ??
	new PrismaClient({
		log:
			process.env.NODE_ENV === 'development'
				? ['query', 'error', 'warn']
				: ['error'],
	})

if (process.env.NODE_ENV !== 'production') {
	globalThis.prisma = prisma
}

/**
 * Connects to the database
 */
export async function connectDatabase(): Promise<void> {
	try {
		await prisma.$connect()
		logger.info('Database connected successfully')
	} catch (error) {
		logger.error('Failed to connect to database:', error)
		throw error
	}
}

/**
 * Disconnects from the database
 */
export async function disconnectDatabase(): Promise<void> {
	try {
		await prisma.$disconnect()
		logger.info('Database disconnected successfully')
	} catch (error) {
		logger.error('Failed to disconnect from database:', error)
		throw error
	}
}

/**
 * Health check for database connection
 */
export async function checkDatabaseHealth(): Promise<boolean> {
	try {
		await prisma.$queryRaw`SELECT 1`
		return true
	} catch (error) {
		logger.error('Database health check failed:', error)
		return false
	}
}
