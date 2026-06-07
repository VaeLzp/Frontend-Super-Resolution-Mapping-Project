<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Activity, Moon, Sparkles, Sun } from 'lucide-vue-next'
import { checkHealth } from '@/api/client'
import { useThemeStore } from '@/stores/themeStore'

const themeStore = useThemeStore()
const serverOnline = ref<boolean | null>(null)
const serverMessage = ref('')
let healthTimer: ReturnType<typeof setInterval> | null = null

async function pollHealth() {
  try {
    const res = await checkHealth()
    serverOnline.value = res.success
    serverMessage.value = res.message
  } catch {
    serverOnline.value = false
    serverMessage.value = '后端服务未连接'
  }
}

onMounted(() => {
  pollHealth()
  healthTimer = setInterval(pollHealth, 15000)
})

onUnmounted(() => {
  if (healthTimer) clearInterval(healthTimer)
})
</script>

<template>
  <header class="header glass">
    <div class="header-inner">
      <div class="brand">
        <div class="brand-icon">
          <Sparkles :size="22" />
        </div>
        <div class="brand-text">
          <h1>超分辨率制图</h1>
          <p>智能图像增强 · 一键提升画质</p>
        </div>
      </div>

      <div class="header-actions">
        <div
          class="server-status"
          :class="{ online: serverOnline, offline: serverOnline === false }"
          :title="serverMessage"
        >
          <Activity :size="14" />
          <span>{{ serverOnline ? '服务在线' : serverOnline === false ? '服务离线' : '检测中…' }}</span>
        </div>

        <button
          class="btn-icon theme-toggle"
          :title="themeStore.theme === 'light' ? '切换夜间模式' : '切换亮色模式'"
          @click="themeStore.toggle()"
        >
          <Transition name="fade" mode="out-in">
            <Sun v-if="themeStore.theme === 'light'" :size="20" key="sun" />
            <Moon v-else :size="20" key="moon" />
          </Transition>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid var(--border-color);
}

.header-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--accent-gradient);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: var(--shadow-glow);
}

.brand-text h1 {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.brand-text p {
  font-size: 0.8125rem;
  color: var(--text-tertiary);
  margin-top: 2px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.server-status {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 980px;
  font-size: 0.8125rem;
  font-weight: 500;
  background: var(--bg-hover);
  color: var(--text-tertiary);
  transition: all var(--transition);
}

.server-status.online {
  background: var(--success-bg);
  color: var(--success);
}

.server-status.offline {
  background: var(--error-bg);
  color: var(--error);
}

.theme-toggle {
  border: 1px solid var(--border-color);
}

@media (max-width: 640px) {
  .header-inner {
    padding: 12px 16px;
  }

  .brand-text p {
    display: none;
  }

  .server-status span {
    display: none;
  }
}
</style>
