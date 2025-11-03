import { Router, Request, Response } from 'express'
import { checkDatabaseHealth } from '../services/prisma.service'

const router = Router()

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     description: Returns server health status including database connectivity
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Server is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Server is healthy
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 uptime:
 *                   type: number
 *                   example: 1234.56
 *                 services:
 *                   type: object
 *                   properties:
 *                     database:
 *                       type: string
 *                       example: connected
 *       503:
 *         description: Server is unhealthy
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', async (_req: Request, res: Response) => {
	const dbHealthy = await checkDatabaseHealth()

	const statusCode = dbHealthy ? 200 : 503

	res.status(statusCode).json({
		success: dbHealthy,
		message: dbHealthy ? 'Server is healthy' : 'Server is unhealthy',
		timestamp: new Date().toISOString(),
		uptime: process.uptime(),
		services: {
			database: dbHealthy ? 'connected' : 'disconnected',
		},
	})
})

export default router
