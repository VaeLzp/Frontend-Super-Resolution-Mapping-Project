<script setup lang="ts">
import { CheckSquare, Square, Trash2 } from 'lucide-vue-next'
import { useImageStore } from '@/stores/imageStore'
import EmptyState from './EmptyState.vue'
import FilterTabs from './FilterTabs.vue'
import ImageCard from './ImageCard.vue'

const store = useImageStore()
</script>

<template>
  <section class="image-grid-section">
    <div v-if="store.images.length" class="grid-toolbar">
      <FilterTabs />

      <div class="toolbar-actions">
        <button class="btn btn-ghost" @click="store.toggleSelectAll()">
          <CheckSquare v-if="store.allSelected" :size="16" />
          <Square v-else :size="16" />
          {{ store.allSelected ? '取消全选' : '全选' }}
        </button>

        <button
          v-if="store.hasSelection"
          class="btn btn-danger"
          @click="store.removeSelected()"
        >
          <Trash2 :size="16" />
          删除选中 ({{ store.selectedCount }})
        </button>
      </div>
    </div>

    <TransitionGroup
      v-if="store.filteredImages.length"
      name="list"
      tag="div"
      class="image-grid"
    >
      <ImageCard
        v-for="(img, index) in store.filteredImages"
        :key="img.id"
        :image="img"
        :style="{ animationDelay: `${index * 0.05}s` }"
      />
    </TransitionGroup>

    <EmptyState
      v-else-if="!store.images.length"
      type="no-images"
    />
    <EmptyState
      v-else
      type="no-filter-results"
      :filter="store.statusFilter"
    />
  </section>
</template>

<style scoped>
.image-grid-section {
  flex: 1;
  min-width: 0;
}

.grid-toolbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.image-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: relative;
}

@media (max-width: 640px) {

  .grid-toolbar {
    flex-direction: column;
  }

  .toolbar-actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
