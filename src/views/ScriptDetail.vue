<template>
  <div class="page">
    <van-nav-bar title="脚本详情" left-arrow @click-left="$router.back()">
      <template #right>
        <van-icon name="delete-o" size="18" @click="handleDelete" />
      </template>
    </van-nav-bar>

    <template v-if="script">
      <!-- 脚本头部 -->
      <div class="script-header card">
        <h2 class="script-title">{{ script.title }}</h2>
        <p class="script-summary">{{ script.summary }}</p>
        <div class="script-meta-row">
          <van-tag type="primary" plain>{{ script.liveType }}</van-tag>
          <span class="meta-item">⏱ {{ script.duration }}分钟</span>
          <span class="meta-item">📋 {{ script.phases?.length || 0 }}个阶段</span>
        </div>
      </div>

      <!-- 时间线视图 -->
      <div class="section-title">📅 直播时间线</div>
      <div class="timeline">
        <div
          v-for="(phase, idx) in script.phases"
          :key="idx"
          class="timeline-item"
        >
          <div class="timeline-dot" :style="{ background: phaseColors[idx % phaseColors.length] }"></div>
          <div class="timeline-line" v-if="idx < script.phases.length - 1"></div>
          <div class="timeline-content card">
            <div class="phase-header">
              <span class="phase-name" :style="{ color: phaseColors[idx % phaseColors.length] }">
                {{ phase.name }}
              </span>
              <span class="phase-time">{{ phase.startTime }}'-{{ phase.endTime }}'</span>
            </div>
            <p class="phase-goal">🎯 {{ phase.goal }}</p>
            
            <!-- 话术列表 -->
            <div class="phase-scripts">
              <div class="sub-title">💬 话术</div>
              <div v-for="(s, si) in phase.scripts" :key="si" class="script-line">
                <van-icon name="chat-o" size="14" color="#999" />
                <span>{{ s }}</span>
              </div>
            </div>

            <!-- 提示 -->
            <div class="phase-tips" v-if="phase.tips?.length">
              <div class="sub-title">💡 提示</div>
              <div v-for="(t, ti) in phase.tips" :key="ti" class="tip-line">
                {{ t }}
              </div>
            </div>

            <!-- 互动 -->
            <div class="phase-interactions" v-if="phase.interactions?.length">
              <div class="sub-title">🤝 互动方式</div>
              <div class="interaction-tags">
                <van-tag v-for="(inter, ii) in phase.interactions" :key="ii" plain type="primary" size="medium">
                  {{ inter }}
                </van-tag>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 救场话术 -->
      <div class="section-title" v-if="script.coldRescue?.length">🆘 冷场救急</div>
      <div class="rescue-list" v-if="script.coldRescue?.length">
        <div v-for="(r, i) in script.coldRescue" :key="i" class="rescue-item card" @click="copyText(r)">
          <van-icon name="volume-o" color="#ff6034" />
          <span>{{ r }}</span>
          <van-icon name="description" color="#999" size="14" />
        </div>
      </div>

      <!-- 过渡话术 -->
      <div class="section-title" v-if="script.transitions?.length">🔄 过渡话术</div>
      <div class="transition-list" v-if="script.transitions?.length">
        <div v-for="(t, i) in script.transitions" :key="i" class="rescue-item card" @click="copyText(t)">
          <van-icon name="arrow-right" color="#1989fa" />
          <span>{{ t }}</span>
          <van-icon name="description" color="#999" size="14" />
        </div>
      </div>

      <!-- 开始直播按钮 -->
      <div class="start-live-area">
        <van-button type="primary" block round size="large" @click="startLive" class="start-btn">
          🎬 使用此脚本开始直播
        </van-button>
      </div>
    </template>

    <!-- 空状态 -->
    <div class="empty-state" v-else>
      <van-loading size="24px" v-if="loading">加载中...</van-loading>
      <p v-else>脚本不存在或已删除</p>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useScriptStore } from '../stores/script'
import { useLiveStore } from '../stores/live'
import { showSuccessToast, showConfirmDialog } from 'vant'

const route = useRoute()
const router = useRouter()
const scriptStore = useScriptStore()
const liveStore = useLiveStore()

const script = computed(() => scriptStore.currentScript)
const loading = computed(() => scriptStore.loading)

const phaseColors = ['#ff6034', '#1989fa', '#07c160', '#7232dd', '#faad14', '#eb2f96']

onMounted(() => {
  const id = route.params.id
  if (id && scriptStore.scripts.length) {
    scriptStore.getScript(id)
  } else {
    scriptStore.loadScripts().then(() => {
      scriptStore.getScript(id)
    })
  }
})

async function handleDelete() {
  try {
    await showConfirmDialog({ title: '确认删除', message: '删除后无法恢复，确定要删除这个脚本吗？' })
    await scriptStore.deleteScript(route.params.id)
    showSuccessToast('已删除')
    router.back()
  } catch { /* cancelled */ }
}

function startLive() {
  liveStore.startLive(script.value)
  router.push(`/live/assist/${script.value.id}`)
}

function copyText(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text)
    showSuccessToast('已复制到剪贴板')
  }
}
</script>

<style scoped>
.script-header {
  text-align: center;
}
.script-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 6px;
}
.script-summary {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}
.script-meta-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: var(--text-secondary);
}

.timeline {
  padding: 0 16px;
  position: relative;
}
.timeline-item {
  position: relative;
  padding-left: 24px;
  padding-bottom: 16px;
}
.timeline-dot {
  position: absolute;
  left: 0;
  top: 16px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  z-index: 1;
}
.timeline-line {
  position: absolute;
  left: 5px;
  top: 30px;
  bottom: 0;
  width: 2px;
  background: var(--border);
}

.phase-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}
.phase-name {
  font-size: 15px;
  font-weight: 600;
}
.phase-time {
  font-size: 12px;
  color: var(--text-secondary);
  background: var(--bg);
  padding: 2px 8px;
  border-radius: 10px;
}
.phase-goal {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.sub-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 6px;
}
.script-line {
  display: flex;
  gap: 6px;
  align-items: flex-start;
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 4px;
  color: var(--text);
}
.tip-line {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 2px;
  padding-left: 8px;
  border-left: 2px solid #faad14;
}
.interaction-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.rescue-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  cursor: pointer;
  padding: 12px 16px;
}
.rescue-item span {
  flex: 1;
}
.rescue-list, .transition-list {
  padding: 0 12px;
}

.start-live-area {
  padding: 20px 16px;
}
.start-btn {
  height: 48px;
  font-size: 16px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}
</style>
