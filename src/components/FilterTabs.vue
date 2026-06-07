<script setup lang="ts">
import { CheckCircle2, Filter, Layers, Clock } from 'lucide-vue-next'
import { useImageStore } from '@/stores/imageStore'
import type { StatusFilter } from '@/types'

const store = useImageStore()

const tabs: { key: StatusFilter; label: string; icon: typeof Filter; count: () => number }[] = [
  { key: 'all', label: '全部', icon: Layers, count: () => store.stats.total },
  { key: 'completed', label: '已完成', icon: CheckCircle2, count: () => store.stats.completed },
  { key: 'pending', label: '未完成', icon: Clock, count: () => store.stats.pending },
]
</script>

<template>
  <div class="filter-bar">
    <div class="filter-tabs">
      <Filter :size="16" class="filter-icon" />
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="filter-tab"
        :class="{ active: store.statusFilter === tab.key }"
        @click="store.statusFilter = tab.key"
      >
        <component :is="tab.icon" :size="15" />
        {{ tab.label }}
        <span class="tab-count">{{ tab.count() }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  margin-bottom: 20px;
}

.filter-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.filter-icon {
  color: var(--text-tertiary);
  margin-right: 4px;
}

.filter-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 980px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid transparent;
  transition: all var(--transition);
}

.filter-tab:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.filter-tab.active {
  background: var(--accent-light);
  color: var(--accent);
  border-color: transparent;
}

.tab-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 980px;
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--bg-active);
}

.filter-tab.active .tab-count {
  background: var(--accent);
  color: #fff;
}
</style>
