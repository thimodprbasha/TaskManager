import express, { Express, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import swaggerUi from 'swagger-ui-express'
import { env } from './config/env'
import { logger } from './config/logger'
import { swaggerSpec } from './config/swagger'
import { errorHandler } from './middleware/error-handler'
import { requestLogger } from './middleware/request-logger'
import healthRoutes from './routes/health.route'
import authRoutes from './routes/auth.route'

/**
 * Creates and configures Express application
 */
function createApp(): Express {
	const app = express()

	// Security middleware
	app.use(helmet())

	// CORS configuration
	app.use(
		cors({
			origin:
				env.nodeEnv === 'production'
					? process.env.ALLOWED_ORIGINS?.split(',') ||
					  []
					: '*',
			credentials: true,
		})
	)

	// Compression middleware
	app.use(compression())

	// Body parsing middleware
	app.use(express.json({ limit: '10mb' }))
	app.use(express.urlencoded({ extended: true, limit: '10mb' }))

	// Request logging
	app.use(requestLogger)

	// Swagger API documentation
	if (env.nodeEnv !== 'production') {
		app.use(
			'/api-docs',
			swaggerUi.serve,
			swaggerUi.setup(swaggerSpec, {
				customCss: '.swagger-ui .topbar { display: none }',
				customSiteTitle: 'NoteTaker API Documentation',
			})
		)
		logger.info(
			`📚 API docs available at http://localhost:${env.port}/api-docs`
		)
	}

	// Health check route
	app.use('/health', healthRoutes)

	// Auth routes
	app.use(`/api/${env.apiVersion}/auth`, authRoutes)

	// API routes (to be added)
	const apiPath = `/api/${env.apiVersion}`
	app.use(apiPath, (_req: Request, res: Response) => {
		res.json({
			success: true,
			message: 'API is running',
			version: env.apiVersion,
		})
	})

	// Root route
	app.get('/', (_req: Request, res: Response) => {
		res.json({
			success: true,
			message: 'NoteTaker API',
			version: '1.0.0',
			environment: env.nodeEnv,
		})
	})

	// 404 handler
	app.use((req: Request, res: Response) => {
		res.status(404).json({
			success: false,
			message: 'Route not found',
			path: req.path,
		})
	})

	// Error handling middleware (must be last)
	app.use(errorHandler)

	return app
}

/**
 * Starts the Express server
 */
async function startServer(): Promise<void> {
	try {
		const app = createApp()

		const server = app.listen(env.port, () => {
			logger.info(
				`🚀 Server running on port ${env.port} in ${env.nodeEnv} mode`
			)
			logger.info(`📍 Health check: http://localhost:${env.port}/health`)
			logger.info(
				`📍 API endpoint: http://localhost:${env.port}/api/${env.apiVersion}`
			)
		})

		// Graceful shutdown
		process.on('SIGTERM', () => {
			logger.info('SIGTERM signal received: closing HTTP server')
			server.close(() => {
				logger.info('HTTP server closed')
				process.exit(0)
			})
		})

		process.on('SIGINT', () => {
			logger.info('SIGINT signal received: closing HTTP server')
			server.close(() => {
				logger.info('HTTP server closed')
				process.exit(0)
			})
		})
	} catch (error) {
		logger.error('Failed to start server:', error)
		process.exit(1)
	}
}

// Start server if this file is run directly
if (require.main === module) {
	startServer()
}

export { createApp, startServer }
