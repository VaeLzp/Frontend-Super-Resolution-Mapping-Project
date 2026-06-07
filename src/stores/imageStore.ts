import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { processWithAI, processWithAlgorithm } from '@/api/client'
import type {
  ImageItem,
  ProcessConfig,
  ProcessStatus,
  StatusFilter,
} from '@/types'
import { loadImageFromFile } from '@/composables/useImageLoader'

export const useImageStore = defineStore('images', () => {
  const images = ref<ImageItem[]>([])
  const config = ref<ProcessConfig>({ method: 'bicubic', scale: 2 })
  const statusFilter = ref<StatusFilter>('all')
  const isProcessing = ref(false)

  const filteredImages = computed(() => {
    if (statusFilter.value === 'all') return images.value
    if (statusFilter.value === 'completed') {
      return images.value.filter((img) => img.status === 'completed')
    }
    return images.value.filter(
      (img) => img.status === 'pending' || img.status === 'processing' || img.status === 'error',
    )
  })

  const selectedImages = computed(() => images.value.filter((img) => img.selected))
  const selectedCount = computed(() => selectedImages.value.length)
  const hasSelection = computed(() => selectedCount.value > 0)
  const allSelected = computed(
    () => images.value.length > 0 && images.value.every((img) => img.selected),
  )

  const stats = computed(() => ({
    total: images.value.length,
    completed: images.value.filter((i) => i.status === 'completed').length,
    pending: images.value.filter(
      (i) => i.status === 'pending' || i.status === 'processing' || i.status === 'error',
    ).length,
  }))

  async function addFiles(files: FileList | File[]) {
    const fileArray = Array.from(files).filter((f) => f.type.startsWith('image/'))
    const loaded = await Promise.all(fileArray.map(loadImageFromFile))
    images.value.push(...loaded)
  }

  function removeImage(id: string) {
    images.value = images.value.filter((img) => img.id !== id)
  }

  function removeSelected() {
    const selectedIds = new Set(selectedImages.value.map((img) => img.id))
    images.value = images.value.filter((img) => !selectedIds.has(img.id))
  }

  function toggleSelect(id: string) {
    const img = images.value.find((i) => i.id === id)
    if (img) img.selected = !img.selected
  }

  function toggleSelectAll() {
    const next = !allSelected.value
    images.value.forEach((img) => {
      img.selected = next
    })
  }

  function clearSelection() {
    images.value.forEach((img) => {
      img.selected = false
    })
  }

  function setStatus(id: string, status: ProcessStatus, extra?: Partial<ImageItem>) {
    const img = images.value.find((i) => i.id === id)
    if (img) {
      img.status = status
      if (extra) Object.assign(img, extra)
    }
  }

  async function processImage(id: string) {
    const img = images.value.find((i) => i.id === id)
    if (!img || img.status === 'processing') return

    setStatus(id, 'processing', { errorMessage: undefined })

    try {
      const result =
        config.value.method === 'ai'
          ? await processWithAI(img.dataUrl, config.value.scale)
          : await processWithAlgorithm(img.dataUrl, config.value.scale)

      setStatus(id, 'completed', { result, processedAt: Date.now() })
    } catch (err) {
      setStatus(id, 'error', {
        errorMessage: err instanceof Error ? err.message : '处理失败',
      })
    }
  }

  async function processSelected() {
    const targets = selectedImages.value.filter(
      (img) => img.status !== 'processing',
    )
    if (!targets.length) return

    isProcessing.value = true
    for (const img of targets) {
      await processImage(img.id)
    }
    isProcessing.value = false
  }

  async function processAll() {
    const targets = images.value.filter((img) => img.status !== 'processing')
    if (!targets.length) return

    isProcessing.value = true
    for (const img of targets) {
      await processImage(img.id)
    }
    isProcessing.value = false
  }

  function downloadResult(id: string) {
    const img = images.value.find((i) => i.id === id)
    if (!img?.result?.image) return

    const link = document.createElement('a')
    link.href = img.result.image
    const ext = img.result.mimeType.split('/')[1] ?? 'png'
    const baseName = img.name.replace(/\.[^.]+$/, '')
    link.download = `${baseName}_sr_${img.result.scale}x.${ext}`
    link.click()
  }

  return {
    images,
    config,
    statusFilter,
    isProcessing,
    filteredImages,
    selectedImages,
    selectedCount,
    hasSelection,
    allSelected,
    stats,
    addFiles,
    removeImage,
    removeSelected,
    toggleSelect,
    toggleSelectAll,
    clearSelection,
    processImage,
    processSelected,
    processAll,
    downloadResult,
  }
})
