<script setup lang="ts">
import { ref } from 'vue'
import { ImagePlus, Upload } from 'lucide-vue-next'
import { useImageStore } from '@/stores/imageStore'

const store = useImageStore()
const isDragging = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

function openFilePicker() {
  fileInput.value?.click()
}

async function handleFiles(files: FileList | null) {
  if (!files?.length) return
  await store.addFiles(files)
}

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  handleFiles(input.files)
  input.value = ''
}

function onDragOver(e: DragEvent) {
  e.preventDefault()
  isDragging.value = true
}

function onDragLeave() {
  isDragging.value = false
}

async function onDrop(e: DragEvent) {
  e.preventDefault()
  isDragging.value = false
  await handleFiles(e.dataTransfer?.files ?? null)
}
</script>

<template>
  <div
    class="uploader"
    :class="{ dragging: isDragging }"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="onDrop"
    @click="openFilePicker"
  >
    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      multiple
      hidden
      @change="onFileChange"
    />

    <div class="uploader-content">
      <div class="uploader-icon">
        <Transition name="fade" mode="out-in">
          <Upload v-if="isDragging" :size="36" key="upload" />
          <ImagePlus v-else :size="36" key="plus" />
        </Transition>
      </div>
      <h3>{{ isDragging ? '松开即可添加' : '添加图片' }}</h3>
      <p>点击选择或拖拽图片到此处，支持多张同时上传</p>
      <button class="btn btn-primary uploader-btn" @click.stop="openFilePicker">
        <ImagePlus :size="18" />
        选择图片
      </button>
    </div>

    <div class="uploader-glow" />
  </div>
</template>

<style scoped>
.uploader {
  position: relative;
  border: 2px dashed var(--border-strong);
  border-radius: var(--radius-lg);
  padding: 40px 24px;
  text-align: center;
  cursor: pointer;
  transition: all var(--transition);
  overflow: hidden;
  background: var(--bg-secondary);
}

.uploader:hover,
.uploader.dragging {
  border-color: var(--accent);
  background: var(--accent-light);
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
}

.uploader-icon {
  width: 72px;
  height: 72px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: var(--accent-light);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-spring);
}

.uploader.dragging .uploader-icon {
  transform: scale(1.1);
  background: var(--accent);
  color: #fff;
}

.uploader-content h3 {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 6px;
  letter-spacing: -0.01em;
}

.uploader-content p {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 20px;
}

.uploader-btn {
  pointer-events: none;
}

.uploader-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, var(--accent-light) 0%, transparent 70%);
  opacity: 0;
  transition: opacity var(--transition);
  pointer-events: none;
}

.uploader.dragging .uploader-glow {
  opacity: 1;
}
</style>
