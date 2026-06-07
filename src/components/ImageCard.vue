<script setup lang="ts">
import {
  AlertCircle,
  ArrowRight,
  Check,
  Download,
  ImageIcon,
  Loader2,
  Play,
  Trash2,
} from 'lucide-vue-next'
import { formatFileSize } from '@/composables/useImageLoader'
import { useImageStore } from '@/stores/imageStore'
import type { ImageItem } from '@/types'

defineProps<{ image: ImageItem }>()
const store = useImageStore()

const statusLabels: Record<string, string> = {
  pending: '待处理',
  processing: '处理中',
  completed: '已完成',
  error: '失败',
}
</script>

<template>
  <article
    class="image-card"
    :class="[image.status, { selected: image.selected }]"
  >
    <div class="card-header">
      <button
        class="checkbox"
        :class="{ checked: image.selected }"
        @click="store.toggleSelect(image.id)"
      >
        <Check v-if="image.selected" :size="14" />
      </button>

      <h3 class="card-title" :title="image.name">{{ image.name }}</h3>

      <span class="status-badge" :class="image.status">
        {{ statusLabels[image.status] }}
      </span>

      <button
        class="btn btn-danger btn-sm delete-row"
        title="删除此行（原图与结果）"
        @click="store.removeImage(image.id)"
      >
        <Trash2 :size="14" />
        删除
      </button>
    </div>

    <div class="compare-row">
      <!-- 左侧：原图 -->
      <div class="compare-panel original-panel">
        <div class="panel-label">
          <ImageIcon :size="14" />
          <span>原图</span>
        </div>

        <div class="panel-preview">
          <img :src="image.dataUrl" :alt="image.name" loading="lazy" />
        </div>

        <div class="panel-meta">
          <div class="meta-row">
            <div class="meta-chip">
              <span class="chip-label">分辨率</span>
              <span class="chip-value">{{ image.width }} × {{ image.height }}</span>
            </div>
            <div class="meta-chip">
              <span class="chip-label">大小</span>
              <span class="chip-value">{{ formatFileSize(image.size) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="compare-divider">
        <ArrowRight :size="20" />
      </div>

      <!-- 右侧：超分辨率结果 -->
      <div class="compare-panel result-panel">
        <div class="panel-label">
          <span>超分辨率结果</span>
          <span v-if="image.result" class="scale-tag">{{ image.result.scale }}×</span>
        </div>

        <div class="panel-preview">
          <img
            v-if="image.status === 'completed' && image.result"
            :src="image.result.image"
            :alt="`${image.name} 超分辨率`"
            loading="lazy"
          />
          <div v-else-if="image.status === 'processing'" class="panel-placeholder processing">
            <Loader2 :size="36" class="spin" />
            <span>正在生成超分辨率图像…</span>
          </div>
          <div v-else-if="image.status === 'error'" class="panel-placeholder error">
            <AlertCircle :size="36" />
            <span>处理失败</span>
          </div>
          <div v-else class="panel-placeholder">
            <ImageIcon :size="36" />
            <span>等待处理</span>
          </div>
        </div>

        <div class="panel-meta">
          <template v-if="image.result">
            <div class="meta-row meta-row-output">
              <div class="meta-chip highlight">
                <span class="chip-label">输出分辨率</span>
                <span class="chip-value">
                  {{ image.result.width }} × {{ image.result.height }}
                </span>
              </div>
              <button
                v-if="image.status === 'completed'"
                class="btn btn-primary btn-sm download-btn"
                @click="store.downloadResult(image.id)"
              >
                <Download :size="14" />
                下载超分辨率图片
              </button>
            </div>
            <div class="meta-row">
              <div class="meta-chip">
                <span class="chip-label">处理方式</span>
                <span class="chip-value">
                  {{ image.result.method === 'ai' ? 'AI 模型' : '双三次插值' }}
                </span>
              </div>
            </div>
          </template>
          <div v-else class="meta-row">
            <div class="meta-chip muted">
              <span class="chip-value">处理后将在此显示结果</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="image.errorMessage" class="error-msg">
      <AlertCircle :size="14" />
      {{ image.errorMessage }}
    </div>

    <div v-if="image.status !== 'processing'" class="card-footer">
      <button class="btn btn-secondary btn-sm" @click="store.processImage(image.id)">
        <Play :size="14" />
        {{ image.status === 'completed' ? '重新处理' : '开始处理' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.image-card {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  border: 1.5px solid var(--border-color);
  overflow: hidden;
  transition: all var(--transition);
  animation: slideUp 0.5s cubic-bezier(0.25, 0.1, 0.25, 1) both;
}

.image-card:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-md);
}

.image-card.selected {
  border-color: var(--accent);
  box-shadow: var(--shadow-glow);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border-color);
  background: var(--bg-hover);
}

.checkbox {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  border: 2px solid var(--border-strong);
  background: var(--bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  transition: all var(--transition-spring);
}

.checkbox.checked {
  background: var(--accent);
  border-color: var(--accent);
}

.card-title {
  flex: 1;
  font-size: 0.9375rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: -0.01em;
  min-width: 0;
}

.status-badge {
  flex-shrink: 0;
  padding: 3px 10px;
  border-radius: 980px;
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.status-badge.pending { background: var(--bg-active); color: var(--text-tertiary); }
.status-badge.processing { background: var(--processing-bg); color: var(--processing); animation: pulse 1.5s ease infinite; }
.status-badge.completed { background: var(--success-bg); color: var(--success); }
.status-badge.error { background: var(--error-bg); color: var(--error); }

.delete-row {
  flex-shrink: 0;
  margin-left: auto;
}

/* ===== 左右对比：统一行高对齐 ===== */
.compare-row {
  display: grid;
  grid-template-columns: 1fr 40px 1fr;
  align-items: stretch;
}

.compare-panel {
  display: grid;
  grid-template-rows: 32px 300px auto;
  gap: 12px;
  padding: 16px;
  min-width: 0;
}

.original-panel {
  background: var(--bg-primary);
}

.result-panel {
  background: linear-gradient(135deg, var(--accent-light) 0%, transparent 60%);
}

.panel-label {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.scale-tag {
  padding: 2px 8px;
  border-radius: 980px;
  background: var(--accent);
  color: #fff;
  font-size: 0.6875rem;
  font-weight: 700;
}

.panel-preview {
  height: 300px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
}

.panel-preview img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.panel-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  height: 100%;
  padding: 24px;
  color: var(--text-tertiary);
  font-size: 0.875rem;
  text-align: center;
}

.panel-placeholder.processing { color: var(--processing); }
.panel-placeholder.error { color: var(--error); }

.spin {
  animation: spin 1s linear infinite;
}

.panel-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 44px;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.meta-row-output {
  justify-content: space-between;
}

.meta-chip {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  background: var(--bg-hover);
  flex-shrink: 0;
}

.meta-chip.highlight {
  background: var(--accent-light);
}

.meta-chip.muted {
  background: transparent;
  padding: 6px 0;
}

.chip-label {
  font-size: 0.625rem;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.chip-value {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-primary);
}

.meta-chip.highlight .chip-value {
  color: var(--accent);
}

.download-btn {
  flex-shrink: 0;
  margin-left: auto;
}

.compare-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  color: var(--text-tertiary);
  background: var(--bg-secondary);
  border-left: 1px solid var(--border-color);
  border-right: 1px solid var(--border-color);
}

.error-msg {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0 18px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  background: var(--error-bg);
  color: var(--error);
  font-size: 0.8125rem;
  line-height: 1.4;
}

.card-footer {
  padding: 12px 18px 16px;
  border-top: 1px solid var(--border-color);
}

.btn-sm {
  padding: 8px 16px;
  font-size: 0.8125rem;
  border-radius: 980px;
}

@media (max-width: 768px) {
  .compare-row {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
  }

  .compare-panel {
    grid-template-rows: 32px 240px auto;
  }

  .panel-preview {
    height: 240px;
  }

  .compare-divider {
    width: 100%;
    height: 36px;
    border-left: none;
    border-right: none;
    border-top: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
  }

  .compare-divider svg {
    transform: rotate(90deg);
  }

  .meta-row-output {
    flex-direction: column;
    align-items: stretch;
  }

  .download-btn {
    margin-left: 0;
    width: 100%;
    justify-content: center;
  }

  .card-header {
    flex-wrap: wrap;
  }

  .delete-row {
    margin-left: 0;
  }
}
</style>
