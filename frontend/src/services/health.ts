import { apiFetch } from './api'

export interface HealthResponse {
  status: string
  service: string
  timestamp: string
}

export function fetchHealth(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>('/api/v1/health')
}
