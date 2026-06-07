<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import ConfigPanel from '@/components/ConfigPanel.vue'
import ImageGrid from '@/components/ImageGrid.vue'
import ImageUploader from '@/components/ImageUploader.vue'
</script>

<template>
  <div class="home">
    <div class="bg-decoration">
      <div class="orb orb-1" />
      <div class="orb orb-2" />
      <div class="orb orb-3" />
    </div>

    <AppHeader />

    <main class="main-content">
      <div class="hero">
        <h2 class="hero-title">
          让每一张图片
          <span class="gradient-text">更清晰</span>
        </h2>
        <p class="hero-subtitle">
          支持双三次插值与 AI 深度学习两种超分辨率方案，批量处理，即刻预览
        </p>
      </div>

      <div class="layout">
        <aside class="sidebar">
          <ImageUploader />
          <ConfigPanel />
        </aside>

        <div class="content">
          <ImageGrid />
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  position: relative;
}

.bg-decoration {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
  animation: float 20s ease-in-out infinite;
}

.orb-1 {
  width: 500px;
  height: 500px;
  background: #0071e3;
  top: -10%;
  right: -5%;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: #bf5af2;
  bottom: 10%;
  left: -8%;
  animation-delay: -7s;
}

.orb-3 {
  width: 300px;
  height: 300px;
  background: #5ac8fa;
  top: 40%;
  left: 30%;
  animation-delay: -14s;
  opacity: 0.2;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -20px) scale(1.05); }
  66% { transform: translate(-20px, 15px) scale(0.95); }
}

.main-content {
  position: relative;
  z-index: 1;
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px 24px 48px;
}

.hero {
  text-align: center;
  margin-bottom: 40px;
  animation: slideUp 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) both;
}

.hero-title {
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  margin-bottom: 12px;
}

.gradient-text {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: clamp(0.9375rem, 2vw, 1.125rem);
  color: var(--text-secondary);
  max-width: 560px;
  margin: 0 auto;
  line-height: 1.6;
}

.layout {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 28px;
  align-items: start;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: sticky;
  top: 88px;
}

.content {
  min-width: 0;
}

@media (max-width: 960px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
  }
}

@media (max-width: 640px) {
  .main-content {
    padding: 20px 16px 32px;
  }

  .hero {
    margin-bottom: 28px;
  }
}
</style>
