/**
 * API response types
 */

export interface ApiResponse<T = unknown> {
	success: boolean
	message?: string
	data?: T
	timestamp?: string
}

export interface ApiError {
	success: false
	message: string
	timestamp?: string
	stack?: string
}

/**
 * Pagination types
 */
export interface PaginationParams {
	page?: number
	limit?: number
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
	data: T[]
	meta?: {
		page: number
		limit: number
		total: number
		totalPages: number
	}
}
