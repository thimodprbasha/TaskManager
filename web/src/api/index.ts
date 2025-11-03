import client from './client'

export interface SuccessResponse<T> {
  success: boolean
  data: T
  message?: string
  timestamp?: string
}

// Example API calls scaffold
export async function getHealth(): Promise<SuccessResponse<{ uptime: number }>> {
  const res = await client.get('/health')
  return res.data
}

export const api = {
  getHealth,
}

export default api


