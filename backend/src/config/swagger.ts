import swaggerJsdoc from 'swagger-jsdoc'
import { env } from './env'

const options = {
	definition: {
		openapi: '3.0.0',
		info: {
			title: 'NoteTaker API',
			version: '1.0.0',
			description:
				'RESTful API documentation for the NoteTaker application',
			contact: {
				name: 'API Support',
			},
		},
		servers: [
			{
				url: `http://localhost:${env.port}`,
				description: 'Development server',
			},
			{
				url: 'https://api.notetaker.example.com',
				description: 'Production server',
			},
		],
		components: {
			securitySchemes: {
				bearerAuth: {
					type: 'http',
					scheme: 'bearer',
					bearerFormat: 'JWT',
				},
			},
			schemas: {
				Error: {
					type: 'object',
					properties: {
						success: {
							type: 'boolean',
							example: false,
						},
						message: {
							type: 'string',
							example: 'Error message',
						},
						timestamp: {
							type: 'string',
							format: 'date-time',
						},
					},
				},
				SuccessResponse: {
					type: 'object',
					properties: {
						success: {
							type: 'boolean',
							example: true,
						},
						message: {
							type: 'string',
							example: 'Operation successful',
						},
						data: {
							type: 'object',
						},
						timestamp: {
							type: 'string',
							format: 'date-time',
						},
					},
				},
			},
		},
		security: [
			{
				bearerAuth: [],
			},
		],
	},
	apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
}

export const swaggerSpec = swaggerJsdoc(options)