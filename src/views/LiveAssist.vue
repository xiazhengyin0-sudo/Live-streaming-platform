<template>
  <div class="page live-assist-page">
    <!-- 顶部状态栏 -->
    <div class="assist-header" :class="{ 'cold-alert': isColdAlert }">
      <div class="header-top">
        <van-icon name="arrow-left" size="20" color="#fff" @click="handleBack" />
        <div class="live-badge-header blink">
          <span class="dot"></span> LIVE
        </div>
        <div class="timer">{{ formatTime(elapsedSeconds) }}</div>
      </div>
      
      <!-- 冷场预警 -->
      <div class="cold-alert-bar" v-if="isColdAlert">
        ⚠️ 冷场预警！已超过 {{ coldThreshold }}秒 无互动，点击查看救场话术
      </div>
      
      <!-- 进度条 -->
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress * 100 + '%' }"></div>
      </div>
    </div>

    <!-- 当前阶段信息 -->
    <div class="current-phase card" v-if="currentPhase">
      <div class="phase-indicator">
        <div class="phase-dot" :style="{ background: currentPhaseColor }"></div>
        <span class="phase-label" :style="{ color: currentPhaseColor }">{{ currentPhase.name }}</span>
        <span class="phase-time-range">{{ currentPhase.startTime }}'-{{ currentPhase.endTime }}'</span>
      </div>
      <div class="phase-goal">🎯 {{ currentPhase.goal }}</div>
      
      <!-- 当前阶段话术 -->
      <div class="phase-scripts">
        <div class="script-card-mini"
          v-for="(s, i) in currentPhase.scripts"
          :key="i"
          @click="copyText(s)"
        >
          <div class="script-text">{{ s }}</div>
          <van-icon name="description" size="14" color="#999" />
        </div>
      </div>

      <!-- 阶段提示 -->
      <div class="phase-tips" v-if="currentPhase.tips?.length">
        <div v-for="(t, i) in currentPhase.tips" :key="i" class="tip-chip">
          💡 {{ t }}
        </div>
      </div>
    </div>

    <!-- 阶段切换 -->
    <div class="phase-control">
      <van-button size="small" :disabled="currentPhaseIndex <= 0" @click="prevPhase">
        ← 上一阶段
      </van-button>
      <span class="phase-counter">{{ currentPhaseIndex + 1 }} / {{ totalPhases }}</span>
      <van-button size="small" type="primary" :disabled="currentPhaseIndex >= totalPhases - 1" @click="nextPhase">
        下一阶段 →
      </van-button>
    </div>

    <!-- 快捷话术区 -->
    <div class="section-title">💬 快捷话术</div>
    <van-tabs v-model:active="activeTab" animated>
      <van-tab title="当前阶段">
        <div class="quick-phrases">
          <div class="phrase-bubble" v-for="(s, i) in currentPhase?.scripts" :key="i" @click="copyText(s)">
            {{ s }}
          </div>
        </div>
      </van-tab>
      <van-tab title="救场话术">
        <div class="quick-phrases">
          <div class="phrase-bubble rescue" v-for="(r, i) in coldRescuePhrases" :key="i" @click="copyText(r)">
            🆘 {{ r }}
          </div>
        </div>
      </van-tab>
      <van-tab title="过渡话术">
        <div class="quick-phrases">
          <div class="phrase-bubble transition" v-for="(t, i) in transitionPhrases" :key="i" @click="copyText(t)">
            🔄 {{ t }}
          </div>
        </div>
      </van-tab>
    </van-tabs>

    <!-- 互动记录按钮 -->
    <div class="interaction-area">
      <van-button type="success" round block @click="recordInteraction">
        👆 有互动了（消除冷场预警）
      </van-button>
    </div>

    <!-- 结束直播 -->
    <div class="stop-area">
      <van-button type="danger" round block plain @click="handleStop">
        ⏹ 结束直播
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useLiveStore } from '../stores/live'
import { useScriptStore } from '../stores/script'
import { showSuccessToast, showConfirmDialog } from 'vant'
import { ref } from 'vue'

const router = useRouter()
const route = useRoute()
const liveStore = useLiveStore()
const scriptStore = useScriptStore()
const activeTab = ref(0)

const elapsedSeconds = computed(() => liveStore.elapsedSeconds)
const currentPhase = computed(() => liveStore.currentPhase)
const currentPhaseIndex = computed(() => liveStore.currentPhaseIndex)
const progress = computed(() => liveStore.progress)
const isColdAlert = computed(() => liveStore.isColdAlert)
const coldThreshold = computed(() => liveStore.coldThreshold)
const totalPhases = computed(() => liveStore.script?.phases?.length || 0)
const coldRescuePhrases = computed(() => liveStore.script?.coldRescue || [])
const transitionPhrases = computed(() => liveStore.script?.transitions || [])

const phaseColors = ['#ff6034', '#1989fa', '#07c160', '#7232dd', '#faad14', '#eb2f96']
const currentPhaseColor = computed(() => phaseColors[currentPhaseIndex.value % phaseColors.length])

onMounted(() => {
  if (!liveStore.isLive) {
    const id = route.params.scriptId
    scriptStore.loadScripts().then(() => {
      scriptStore.getScript(id)
      if (scriptStore.currentScript) {
        liveStore.startLive(scriptStore.currentScript)
      } else {
        router.replace('/live')
      }
    })
  }
})

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function copyText(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text)
    showSuccessToast('已复制')
  }
  recordInteraction()
}

function recordInteraction() {
  liveStore.recordInteraction()
}

function nextPhase() {
  liveStore.nextPhase()
}

function prevPhase() {
  liveStore.prevPhase()
}

async function handleStop() {
  try {
    await showConfirmDialog({ title: '结束直播', message: '确定要结束本次直播吗？' })
    liveStore.stopLive()
    router.replace('/')
  } catch { /* cancelled */ }
}

function handleBack() {
  router.back()
}
</script>

<style scoped>
.live-assist-page {
  padding-bottom: 20px;
}

.assist-header {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #fff;
  padding: 16px;
  transition: background 0.5s;
}
.assist-header.cold-alert {
  background: linear-gradient(135deg, #ee0a24 0%, #ff6034 100%);
}
.header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.live-badge-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ee0a24;
}
.cold-alert .dot {
  background: #fff;
}
.timer {
  font-size: 24px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.cold-alert-bar {
  background: rgba(255,255,255,0.2);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 12px;
  margin-bottom: 8px;
}
.progress-bar {
  height: 4px;
  background: rgba(255,255,255,0.2);
  border-radius: 2px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: #fff;
  border-radius: 2px;
  transition: width 1s linear;
}

.current-phase {
  margin: 12px;
}
.phase-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.phase-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.phase-label {
  font-size: 16px;
  font-weight: 700;
}
.phase-time-range {
  margin-left: auto;
  font-size: 12px;
  color: var(--text-secondary);
  background: var(--bg);
  padding: 2px 8px;
  border-radius: 10px;
}
.phase-goal {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 12px;
}

.phase-scripts {
  margin-bottom: 12px;
}
.script-card-mini {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: var(--bg);
  border-radius: 8px;
  margin-bottom: 6px;
  cursor: pointer;
  transition: background 0.2s;
}
.script-card-mini:active {
  background: #e8e8e8;
}
.script-text {
  flex: 1;
  font-size: 13px;
  line-height: 1.4;
  margin-right: 8px;
}

.phase-tips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.tip-chip {
  font-size: 11px;
  color: #faad14;
  background: #fffbe6;
  padding: 4px 10px;
  border-radius: 12px;
}

.phase-control {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 8px 16px;
}
.phase-counter {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 600;
}

.quick-phrases {
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.phrase-bubble {
  padding: 10px 14px;
  background: var(--card-bg);
  border-radius: 12px;
  font-size: 13px;
  line-height: 1.4;
  cursor: pointer;
  transition: transform 0.2s;
  border-left: 3px solid var(--primary);
}
.phrase-bubble:active {
  transform: scale(0.98);
}
.phrase-bubble.rescue {
  border-left-color: #ee0a24;
  background: #fff1f0;
}
.phrase-bubble.transition {
  border-left-color: #1989fa;
  background: #f0f9ff;
}

.interaction-area {
  padding: 16px;
}
.stop-area {
  padding: 0 16px 16px;
}
</style>
