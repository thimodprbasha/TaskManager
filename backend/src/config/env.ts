import dotenv from 'dotenv'

dotenv.config()

interface EnvConfig {
	nodeEnv: string
	port: number
	databaseUrl: string
	redisHost: string
	redisPort: number
	jwtSecret: string
	jwtExpiresIn: string
	jwtRefreshExpiresIn: string
	awsRegion: string
	awsAccessKeyId: string
	awsSecretAccessKey: string
	s3BucketName: string
	apiVersion: string
	rateLimitWindowMs: number
	rateLimitMaxRequests: number
	logLevel: string
}

/**
 * Validates and exports environment variables
 * @throws {Error} If required environment variables are missing
 */
function validateEnv(): EnvConfig {
	const required = [
		'NODE_ENV',
		'PORT',
		'DATABASE_URL',
		'JWT_SECRET',
	]

	const missing = required.filter((key) => !process.env[key])

	if (missing.length > 0) {
		throw new Error(
			`Missing required environment variables: ${missing.join(', ')}`
		)
	}

	return {
		nodeEnv: process.env.NODE_ENV || 'development',
		port: parseInt(process.env.PORT || '3000', 10),
		databaseUrl: process.env.DATABASE_URL || '',
		redisHost: process.env.REDIS_HOST || 'localhost',
		redisPort: parseInt(process.env.REDIS_PORT || '6379', 10),
		jwtSecret: process.env.JWT_SECRET || '',
		jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
		jwtRefreshExpiresIn:
			process.env.JWT_REFRESH_EXPIRES_IN || '7d',
		awsRegion: process.env.AWS_REGION || 'us-east-1',
		awsAccessKeyId:
			process.env.AWS_ACCESS_KEY_ID || '',
		awsSecretAccessKey:
			process.env.AWS_SECRET_ACCESS_KEY || '',
		s3BucketName:
			process.env.S3_BUCKET_NAME || 'notetaker-files-dev',
		apiVersion: process.env.API_VERSION || 'v1',
		rateLimitWindowMs: parseInt(
			process.env.RATE_LIMIT_WINDOW_MS || '60000',
			10
		),
		rateLimitMaxRequests: parseInt(
			process.env.RATE_LIMIT_MAX_REQUESTS || '100',
			10
		),
		logLevel: process.env.LOG_LEVEL || 'info',
	}
}

export const env = validateEnv()
