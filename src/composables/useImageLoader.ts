import type { ImageItem } from '@/types'

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsDataURL(file)
  })
}

function getImageDimensions(dataUrl: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight })
    img.onerror = () => reject(new Error('无法解析图片尺寸'))
    img.src = dataUrl
  })
}

export async function loadImageFromFile(file: File): Promise<ImageItem> {
  const dataUrl = await readFileAsDataUrl(file)
  const { width, height } = await getImageDimensions(dataUrl)

  return {
    id: generateId(),
    name: file.name,
    size: file.size,
    mimeType: file.type,
    dataUrl,
    width,
    height,
    status: 'pending',
    selected: false,
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}
