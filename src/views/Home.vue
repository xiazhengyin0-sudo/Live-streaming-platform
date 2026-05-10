<template>
  <div class="page">
    <!-- 顶部 Banner -->
    <div class="home-header gradient-bg">
      <div class="header-content">
        <h1 class="app-title">🎬 直播搭子</h1>
        <p class="app-subtitle">AI智能直播辅助 · 告别冷场</p>
      </div>
      <div class="header-wave"></div>
    </div>

    <!-- 快捷操作 -->
    <div class="section-title">快捷操作</div>
    <div class="quick-actions">
      <div class="action-item" @click="$router.push('/script/create')">
        <div class="action-icon" style="background: linear-gradient(135deg, #ff6034, #ff976a);">
          <van-icon name="edit" size="24" color="#fff" />
        </div>
        <span>创建脚本</span>
      </div>
      <div class="action-item" @click="$router.push('/live')">
        <div class="action-icon" style="background: linear-gradient(135deg, #07c160, #52c41a);">
          <van-icon name="play-circle-o" size="24" color="#fff" />
        </div>
        <span>开始直播</span>
      </div>
      <div class="action-item" @click="$router.push('/phrases')">
        <div class="action-icon" style="background: linear-gradient(135deg, #1989fa, #7232dd);">
          <van-icon name="chat-o" size="24" color="#fff" />
        </div>
        <span>话术库</span>
      </div>
      <div class="action-item" @click="$router.push('/toolbox')">
        <div class="action-icon" style="background: linear-gradient(135deg, #faad14, #ff976a);">
          <van-icon name="apps-o" size="24" color="#fff" />
        </div>
        <span>工具箱</span>
      </div>
    </div>

    <!-- 直播类型选择 -->
    <div class="section-title">选择直播类型</div>
    <div class="type-grid">
      <div
        v-for="t in liveTypes"
        :key="t.id"
        class="type-card"
        @click="selectType(t)"
      >
        <span class="type-icon">{{ t.icon }}</span>
        <span class="type-name">{{ t.name }}</span>
      </div>
    </div>

    <!-- 最近脚本 -->
    <div class="section-title" v-if="recentScripts.length">最近脚本</div>
    <div class="script-list" v-if="recentScripts.length">
      <div
        v-for="s in recentScripts"
        :key="s.id"
        class="script-card card"
        @click="$router.push(`/script/${s.id}`)"
      >
        <div class="script-card-header">
          <span class="script-type-tag" :style="{ background: getTypeColor(s.liveType) }">
            {{ getTypeIcon(s.liveType) }} {{ s.liveType }}
          </span>
          <span class="script-time">{{ formatTime(s.createdAt) }}</span>
        </div>
        <h3 class="script-title">{{ s.title }}</h3>
        <p class="script-desc">{{ s.description || s.summary }}</p>
        <div class="script-meta">
          <span>⏱ {{ s.duration }}分钟</span>
          <span>📋 {{ s.phases?.length || 0 }}个阶段</span>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div class="empty-state" v-if="!recentScripts.length">
      <div class="empty-icon">📝</div>
      <p>还没有脚本，点击"创建脚本"开始吧！</p>
    </div>

    <!-- 安装提示 -->
    <div class="install-hint card" @click="$router.push('/install')">
      <span>📱 将直播搭子安装到手机桌面，随时使用</span>
      <van-icon name="arrow" />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useScriptStore } from '../stores/script'
import { LIVE_TYPES } from '../utils/speech'

const router = useRouter()
const scriptStore = useScriptStore()
const liveTypes = LIVE_TYPES

const recentScripts = computed(() => scriptStore.savedScripts.slice(0, 5))

onMounted(() => {
  scriptStore.loadScripts()
})

function selectType(type) {
  router.push({ path: '/script/create', query: { type: type.id } })
}

function getTypeIcon(typeName) {
  return LIVE_TYPES.find(t => t.name === typeName)?.icon || '🎬'
}

function getTypeColor(typeName) {
  return LIVE_TYPES.find(t => t.name === typeName)?.color || '#ff6034'
}

function formatTime(ts) {
  const d = new Date(ts)
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}
</script>

<style scoped>
.home-header {
  padding: 40px 20px 50px;
  color: #fff;
  position: relative;
  overflow: hidden;
}
.header-content {
  position: relative;
  z-index: 1;
}
.app-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 6px;
}
.app-subtitle {
  font-size: 14px;
  opacity: 0.9;
}
.header-wave {
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 30px;
  background: var(--bg);
  border-radius: 24px 24px 0 0;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  padding: 0 16px;
  margin-top: -10px;
}
.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
.action-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
.action-item span {
  font-size: 12px;
  color: var(--text);
}

.type-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  padding: 0 16px;
}
.type-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 4px;
  border-radius: 12px;
  background: var(--card-bg);
  cursor: pointer;
  transition: transform 0.2s;
}
.type-card:active {
  transform: scale(0.95);
}
.type-icon {
  font-size: 28px;
}
.type-name {
  font-size: 11px;
  color: var(--text);
  text-align: center;
}

.script-list {
  padding: 0 12px;
}
.script-card {
  cursor: pointer;
  transition: transform 0.2s;
}
.script-card:active {
  transform: scale(0.98);
}
.script-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.script-type-tag {
  color: #fff;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
}
.script-time {
  font-size: 11px;
  color: var(--text-secondary);
}
.script-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 4px;
}
.script-desc {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.script-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-secondary);
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-secondary);
}
.empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.install-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 12px;
  padding: 14px 16px;
  background: linear-gradient(135deg, #fff0eb 0%, #f0f9ff 100%);
  font-size: 13px;
  color: var(--primary);
  cursor: pointer;
}
</style>
