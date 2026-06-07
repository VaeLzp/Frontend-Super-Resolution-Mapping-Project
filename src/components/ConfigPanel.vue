<script setup lang="ts">
import { Brain, Cpu, Play, Zap } from 'lucide-vue-next'
import { useImageStore } from '@/stores/imageStore'

const store = useImageStore()
const scaleOptions = [1, 2, 3, 4, 5, 10, 20]
</script>

<template>
  <div class="config-panel glass">
    <div class="config-header">
      <Zap :size="18" />
      <h2>处理配置</h2>
    </div>

    <div class="config-section">
      <label class="config-label">算法选择</label>
      <div class="method-grid">
        <button
          class="method-card"
          :class="{ active: store.config.method === 'bicubic' }"
          @click="store.config.method = 'bicubic'"
        >
          <Cpu :size="22" />
          <div class="method-info">
            <span class="method-name">双三次插值</span>
            <span class="method-desc">快速本地处理，无需联网</span>
          </div>
        </button>
        <button
          class="method-card"
          :class="{ active: store.config.method === 'ai' }"
          @click="store.config.method = 'ai'"
        >
          <Brain :size="22" />
          <div class="method-info">
            <span class="method-name">AI 超分辨率</span>
            <span class="method-desc">Real-ESRGAN 深度学习增强</span>
          </div>
        </button>
      </div>
    </div>

    <div class="config-section">
      <label class="config-label">放大倍数</label>
      <div class="scale-grid">
        <button
          v-for="s in scaleOptions"
          :key="s"
          class="scale-btn"
          :class="{ active: store.config.scale === s }"
          @click="store.config.scale = s"
        >
          {{ s }}×
        </button>
      </div>
      <p class="config-hint">放大倍数 1–20，输出分辨率 = 原始 × 倍数</p>
    </div>

    <div class="config-actions">
      <button
        class="btn btn-primary process-btn"
        :disabled="!store.images.length || store.isProcessing"
        @click="store.hasSelection ? store.processSelected() : store.processAll()"
      >
        <Play :size="18" />
        {{
          store.isProcessing
            ? '处理中…'
            : store.hasSelection
              ? `处理选中 (${store.selectedCount})`
              : '处理全部'
        }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.config-panel {
  border-radius: var(--radius-lg);
  padding: 24px;
}

.config-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
  color: var(--accent);
}

.config-header h2 {
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--text-primary);
}

.config-section {
  margin-bottom: 24px;
}

.config-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 12px;
}

.method-grid {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.method-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  border: 1.5px solid var(--border-color);
  background: var(--bg-secondary);
  text-align: left;
  transition: all var(--transition);
  color: var(--text-secondary);
}

.method-card:hover {
  border-color: var(--border-strong);
  background: var(--bg-hover);
}

.method-card.active {
  border-color: var(--accent);
  background: var(--accent-light);
  color: var(--accent);
  box-shadow: var(--shadow-glow);
}

.method-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.method-name {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--text-primary);
}

.method-card.active .method-name {
  color: var(--accent);
}

.method-desc {
  font-size: 0.75rem;
  color: var(--text-tertiary);
}

.scale-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.scale-btn {
  flex: 1 1 calc(25% - 6px);
  min-width: 52px;
  padding: 12px 8px;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--border-color);
  background: var(--bg-secondary);
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-secondary);
  transition: all var(--transition-spring);
}

.scale-btn:hover {
  border-color: var(--border-strong);
  transform: scale(1.04);
}

.scale-btn.active {
  border-color: var(--accent);
  background: var(--accent);
  color: #fff;
  transform: scale(1.06);
  box-shadow: var(--shadow-glow);
}

.config-hint {
  font-size: 0.75rem;
  color: var(--text-tertiary);
  margin-top: 10px;
}

.config-actions {
  padding-top: 8px;
}

.process-btn {
  width: 100%;
  padding: 14px;
  font-size: 1rem;
}
</style>
