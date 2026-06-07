export type ProcessMethod = 'bicubic' | 'ai'
export type ProcessStatus = 'pending' | 'processing' | 'completed' | 'error'
export type StatusFilter = 'all' | 'completed' | 'pending'

export interface ProcessResult {
  image: string
  mimeType: string
  width: number
  height: number
  originalWidth: number
  originalHeight: number
  scale: number
  method: string
  model?: string
}

export interface ImageItem {
  id: string
  name: string
  size: number
  mimeType: string
  dataUrl: string
  width: number
  height: number
  status: ProcessStatus
  selected: boolean
  result?: ProcessResult
  errorMessage?: string
  processedAt?: number
}

export interface ProcessConfig {
  method: ProcessMethod
  scale: number
}

export interface ApiResponse<T = unknown> {
  success: boolean
  message?: string
  data?: T
}

export interface HealthResponse {
  success: boolean
  message: string
}
