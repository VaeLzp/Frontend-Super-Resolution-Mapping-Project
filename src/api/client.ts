import type { ApiResponse, HealthResponse, ProcessResult } from '@/types'

async function request<T>(
  url: string,
  options?: RequestInit,
): Promise<ApiResponse<T>> {
  const response = await fetch(url, options)
  const json = (await response.json()) as ApiResponse<T>

  if (!response.ok || !json.success) {
    throw new Error(json.message ?? `请求失败 (${response.status})`)
  }

  return json
}

export async function checkHealth(): Promise<HealthResponse> {
  const response = await fetch('/health')
  return (await response.json()) as HealthResponse
}

export async function processWithAlgorithm(
  image: string,
  scale: number,
): Promise<ProcessResult> {
  const result = await request<ProcessResult>('/server/api/algorithm', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image, scale }),
  })
  return result.data!
}

export async function processWithAI(
  image: string,
  scale: number,
): Promise<ProcessResult> {
  const result = await request<ProcessResult>('/server/api/AI', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image, scale }),
  })
  return result.data!
}
