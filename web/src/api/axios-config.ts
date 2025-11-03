import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios'
import { ApiError } from '../types/api'

/**
 * Create configured Axios instance
 */
const createAxiosInstance = (): AxiosInstance => {
	const instance = axios.create({
		baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
		timeout: 10000,
		headers: {
			'Content-Type': 'application/json',
		},
	})

	// Request interceptor
	instance.interceptors.request.use(
		(config: InternalAxiosRequestConfig) => {
			// Add auth token if available
			const token = localStorage.getItem('authToken')
			if (token && config.headers) {
				config.headers.Authorization = `Bearer ${token}`
			}

			// Log request in development
			if (import.meta.env.DEV) {
				console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, {
					params: config.params,
					data: config.data,
				})
			}

			return config
		},
		(error: AxiosError) => {
			if (import.meta.env.DEV) {
				console.error('[API Request Error]', error)
			}
			return Promise.reject(error)
		}
	)

	// Response interceptor
	instance.interceptors.response.use(
		(response) => {
			// Log response in development
			if (import.meta.env.DEV) {
				console.log(`[API Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, {
					status: response.status,
					data: response.data,
				})
			}

			return response
		},
		async (error: AxiosError<ApiError>) => {
			// Log error in development
			if (import.meta.env.DEV) {
				console.error('[API Response Error]', {
					url: error.config?.url,
					method: error.config?.method,
					status: error.response?.status,
					data: error.response?.data,
				})
			}

			// Handle 401 Unauthorized - clear token and redirect to login
			if (error.response?.status === 401) {
				localStorage.removeItem('authToken')
				// Redirect to login will be handled by route guard
			}

			// Transform error to consistent format
			const apiError: ApiError = {
				success: false,
				message:
					error.response?.data?.message ||
					error.message ||
					'An unexpected error occurred',
				timestamp: error.response?.data?.timestamp || new Date().toISOString(),
			}

			return Promise.reject(apiError)
		}
	)

	return instance
}

export const apiClient = createAxiosInstance()

export default apiClient
