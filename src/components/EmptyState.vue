<script setup lang="ts">
import { FilterX, ImageOff } from 'lucide-vue-next'
import type { StatusFilter } from '@/types'

defineProps<{
  type: 'no-images' | 'no-filter-results'
  filter?: StatusFilter
}>()

const filterLabels: Record<StatusFilter, string> = {
  all: '全部',
  completed: '已完成',
  pending: '未完成',
}
</script>

<template>
  <div class="empty-state">
    <div class="empty-icon">
      <ImageOff v-if="type === 'no-images'" :size="40" />
      <FilterX v-else :size="40" />
    </div>
    <h3 v-if="type === 'no-images'">还没有图片</h3>
    <h3 v-else>没有「{{ filter ? filterLabels[filter] : '' }}」状态的图片</h3>
    <p v-if="type === 'no-images'">
      点击上方上传区域或拖拽图片文件开始超分辨率处理
    </p>
    <p v-else>尝试切换其他筛选条件查看图片</p>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 24px;
  text-align: center;
  animation: fadeIn 0.5s ease;
}

.empty-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--bg-hover);
  color: var(--text-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.empty-state h3 {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 8px;
  letter-spacing: -0.01em;
}

.empty-state p {
  font-size: 0.875rem;
  color: var(--text-secondary);
  max-width: 320px;
}
</style>
