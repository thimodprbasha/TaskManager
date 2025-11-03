import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1'

export interface ApiErrorData {
  success?: boolean
  message?: string
  errors?: Record<string, string[]>
  timestamp?: string
}

// Create axios instance
const client: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor: add auth token
client.interceptors.request.use((config: AxiosRequestConfig) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug('[API →]', config.method?.toUpperCase(), config.baseURL, config.url, config.params || '', config.data || '')
  }
  return config
})

// Simple retry configuration on network errors and 5xx (max 2 attempts)
function shouldRetry(error: AxiosError): boolean {
  const status = error.response?.status
  return !status || (status >= 500 && status < 600)
}

client.interceptors.response.use(
  (response: AxiosResponse) => {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.debug('[API ←]', response.status, response.config.url)
    }
    return response
  },
  async (error: AxiosError<ApiErrorData>) => {
    const config = error.config as AxiosRequestConfig & { __retryCount?: number }
    if (config && shouldRetry(error)) {
      config.__retryCount = (config.__retryCount || 0) + 1
      if (config.__retryCount <= 2) {
        return client(config)
      }
    }

    // Handle Unauthorized globally
    if (error.response?.status === 401) {
      // Optionally dispatch logout or redirect
      // localStorage.removeItem('auth_token')
    }

    return Promise.reject(error)
  }
)

export default client


