<template>
  <div class="page">
    <van-nav-bar title="直播中心" />

    <!-- 当前直播状态 -->
    <div class="status-card card" v-if="liveStore.isLive" @click="$router.push(`/live/assist/${liveStore.script?.id || ''}`)">
      <div class="live-badge blink">
        <span class="dot"></span> 直播中
      </div>
      <h3>{{ liveStore.script?.title || '直播中' }}</h3>
      <p>已直播 {{ formatDuration(liveStore.elapsedSeconds) }}</p>
      <van-button type="primary" size="small" round>进入直播助手 →</van-button>
    </div>

    <!-- 选择脚本开始直播 -->
    <template v-if="!liveStore.isLive">
      <div class="section-title">选择脚本开始直播</div>
      
      <div v-if="scripts.length" class="script-select-list">
        <div
          v-for="s in scripts"
          :key="s.id"
          class="script-select-item card"
          @click="selectScript(s)"
        >
          <div class="ssi-header">
            <span class="ssi-type" :style="{ background: getTypeColor(s.liveType) }">
              {{ getTypeIcon(s.liveType) }} {{ s.liveType }}
            </span>
            <span class="ssi-duration">⏱ {{ s.duration }}分钟</span>
          </div>
          <h4>{{ s.title }}</h4>
          <p>{{ s.summary || s.description }}</p>
          <van-button type="primary" size="small" round>开始直播</van-button>
        </div>
      </div>

      <div class="empty-state" v-else>
        <div class="empty-icon">🎬</div>
        <p>还没有脚本</p>
        <van-button type="primary" round size="small" @click="$router.push('/script/create')">
          创建脚本
        </van-button>
      </div>
    </template>

    <!-- 直播记录 -->
    <div class="section-title">直播记录</div>
    <div class="empty-hint">
      <p>完成直播后将在这里显示记录</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useScriptStore } from '../stores/script'
import { useLiveStore } from '../stores/live'
import { LIVE_TYPES } from '../utils/speech'

const router = useRouter()
const scriptStore = useScriptStore()
const liveStore = useLiveStore()

const scripts = computed(() => scriptStore.savedScripts)

onMounted(() => {
  scriptStore.loadScripts()
})

function selectScript(s) {
  liveStore.startLive(s)
  router.push(`/live/assist/${s.id}`)
}

function getTypeIcon(typeName) {
  return LIVE_TYPES.find(t => t.name === typeName)?.icon || '🎬'
}
function getTypeColor(typeName) {
  return LIVE_TYPES.find(t => t.name === typeName)?.color || '#ff6034'
}
function formatDuration(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}分${s}秒`
}
</script>

<style scoped>
.status-card {
  text-align: center;
  padding: 24px;
}
.live-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ee0a24;
  color: #fff;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 12px;
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #fff;
}
.status-card h3 {
  font-size: 16px;
  margin-bottom: 6px;
}
.status-card p {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 12px;
}

.script-select-list {
  padding: 0 12px;
}
.script-select-item {
  cursor: pointer;
  transition: transform 0.2s;
}
.script-select-item:active {
  transform: scale(0.98);
}
.ssi-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.ssi-type {
  color: #fff;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
}
.ssi-duration {
  font-size: 12px;
  color: var(--text-secondary);
}
.script-select-item h4 {
  font-size: 15px;
  margin-bottom: 4px;
}
.script-select-item p {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
.empty-hint {
  text-align: center;
  padding: 30px;
  color: var(--text-secondary);
  font-size: 13px;
}
</style>
