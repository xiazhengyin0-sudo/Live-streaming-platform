<template>
  <div class="page">
    <van-nav-bar title="工具箱" />

    <!-- 提词器 -->
    <div class="tool-section">
      <div class="section-title">📜 提词器</div>
      <div class="tool-desc">滚动显示话术，像专业提词器一样</div>
      <div class="card prompter-card">
        <van-field
          v-model="prompterText"
          type="textarea"
          rows="6"
          placeholder="在这里粘贴你的话术，点击开始提词..."
        />
        <div class="prompter-controls">
          <van-button size="small" :type="isPrompting ? 'danger' : 'primary'" @click="togglePrompter">
            {{ isPrompting ? '⏸ 暂停' : '▶ 开始提词' }}
          </van-button>
          <div class="speed-control">
            <span>速度</span>
            <van-slider v-model="prompterSpeed" :min="1" :max="10" :step="1" style="width: 100px;" />
          </div>
        </div>
        <div class="prompter-display" v-if="isPrompting" ref="prompterRef">
          <div class="prompter-scroll" :style="{ transform: `translateY(-${scrollOffset}px)` }">
            {{ prompterText }}
          </div>
        </div>
      </div>
    </div>

    <!-- 倒计时提醒 -->
    <div class="tool-section">
      <div class="section-title">⏰ 倒计时提醒</div>
      <div class="tool-desc">设置重要时间节点提醒</div>
      <div class="card">
        <div class="countdown-setter">
          <van-field v-model="countdownLabel" label="提醒内容" placeholder="例：开始抽奖" />
          <van-field v-model="countdownMinutes" type="digit" label="分钟数" placeholder="5" />
          <van-button type="primary" size="small" @click="addCountdown">添加</van-button>
        </div>
        <div class="countdown-list">
          <div v-for="(c, i) in countdowns" :key="i" class="countdown-item">
            <div class="cd-info">
              <span class="cd-label">{{ c.label }}</span>
              <span class="cd-time" :class="{ 'cd-alert': c.remaining <= 60 }">
                {{ formatCountdown(c.remaining) }}
              </span>
            </div>
            <van-progress :percentage="c.percentage" :color="c.remaining <= 60 ? '#ee0a24' : '#07c160'" stroke-width="4" />
            <van-icon name="delete-o" size="16" color="#999" @click="removeCountdown(i)" />
          </div>
        </div>
      </div>
    </div>

    <!-- 开播清单 -->
    <div class="tool-section">
      <div class="section-title">✅ 开播清单</div>
      <div class="tool-desc">开播前必备事项核对</div>
      <div class="card checklist-card">
        <div v-for="(item, i) in checklist" :key="i" class="check-item"
          @click="item.checked = !item.checked">
          <van-checkbox v-model="item.checked" shape="square">{{ item.text }}</van-checkbox>
        </div>
        <div class="check-progress">
          已完成 {{ checkedCount }}/{{ checklist.length }}
          <van-progress :percentage="checkPercentage" color="#07c160" :stroke-width="6" />
        </div>
      </div>
    </div>

    <!-- 弹幕模拟器 -->
    <div class="tool-section">
      <div class="section-title">💬 弹幕模拟练习</div>
      <div class="tool-desc">模拟弹幕互动，练习应对能力</div>
      <div class="card">
        <div class="danmaku-area" ref="danmakuArea">
          <div v-for="(d, i) in danmakus" :key="i" class="danmaku-msg"
            :style="{ animationDuration: (3 + Math.random() * 4) + 's', animationDelay: Math.random() * 0.5 + 's' }">
            {{ d }}
          </div>
        </div>
        <div class="danmaku-controls">
          <van-button size="small" @click="addRandomDanmaku">来条弹幕</van-button>
          <van-button size="small" type="primary" @click="startDanmakuRain">弹幕雨</van-button>
          <van-button size="small" type="danger" plain @click="danmakus = []">清空</van-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { showToast } from 'vant'

// ===== 提词器 =====
const prompterText = ref('')
const isPrompting = ref(false)
const prompterSpeed = ref(3)
const scrollOffset = ref(0)
const prompterRef = ref(null)
let prompterTimer = null

function togglePrompter() {
  if (!prompterText.value.trim()) {
    showToast('请先输入话术内容')
    return
  }
  isPrompting.value = !isPrompting.value
  if (isPrompting.value) {
    prompterTimer = setInterval(() => {
      scrollOffset.value += prompterSpeed.value * 0.5
    }, 50)
  } else {
    clearInterval(prompterTimer)
  }
}

onUnmounted(() => {
  if (prompterTimer) clearInterval(prompterTimer)
  if (countdownTimer) clearInterval(countdownTimer)
})

// ===== 倒计时 =====
const countdownLabel = ref('')
const countdownMinutes = ref('')
const countdowns = ref([])
let countdownTimer = null

onMounted(() => {
  countdownTimer = setInterval(() => {
    countdowns.value.forEach(c => {
      if (c.remaining > 0) {
        c.remaining--
        c.percentage = Math.max(0, ((c.total - c.remaining) / c.total) * 100)
        if (c.remaining === 0) {
          showToast(`⏰ 时间到：${c.label}`)
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('直播搭子', { body: `时间到：${c.label}` })
          }
        }
      }
    })
  }, 1000)
})

function addCountdown() {
  if (!countdownLabel.value.trim() || !countdownMinutes.value) return
  const total = parseInt(countdownMinutes.value) * 60
  countdowns.value.push({
    label: countdownLabel.value,
    total,
    remaining: total,
    percentage: 0
  })
  countdownLabel.value = ''
  countdownMinutes.value = ''
}

function removeCountdown(i) {
  countdowns.value.splice(i, 1)
}

function formatCountdown(s) {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}:${String(sec).padStart(2, '0')}`
}

// ===== 开播清单 =====
const checklist = ref([
  { text: '检查网络连接', checked: false },
  { text: '测试摄像头和麦克风', checked: false },
  { text: '调整灯光和背景', checked: false },
  { text: '准备直播脚本', checked: false },
  { text: '确认商品/道具准备', checked: false },
  { text: '设置直播标题和封面', checked: false },
  { text: '开启手机免打扰模式', checked: false },
  { text: '准备水杯和纸巾', checked: false },
  { text: '检查直播间链接', checked: false },
  { text: '深呼吸，调整状态！', checked: false }
])

const checkedCount = computed(() => checklist.value.filter(c => c.checked).length)
const checkPercentage = computed(() => Math.round((checkedCount.value / checklist.value.length) * 100))

// ===== 弹幕模拟 =====
const danmakus = ref([])
const danmakuTemplates = [
  '主播好美！', '666', '来了来了', '第一次来', '关注了！',
  '哈哈哈哈', '这个好便宜', '能便宜点吗', '主播多大了', '在哪里买的',
  '还有吗', '已下单！', '主播唱歌吧', '怎么买', '几点播',
  '好看好看', '下次什么时候播', '加油！', '主播好帅', '能看看细节吗',
  '包邮吗', '什么材质', '支持一下', '太贵了', '比上次便宜了'
]

function addRandomDanmaku() {
  const text = danmakuTemplates[Math.floor(Math.random() * danmakuTemplates.length)]
  danmakus.value.push(text)
  if (danmakus.value.length > 20) danmakus.value.shift()
}

function startDanmakuRain() {
  let count = 0
  const rain = setInterval(() => {
    addRandomDanmaku()
    count++
    if (count >= 10) clearInterval(rain)
  }, 300)
}
</script>

<style scoped>
.tool-section {
  margin-bottom: 8px;
}
.tool-desc {
  font-size: 12px;
  color: var(--text-secondary);
  padding: 0 16px 8px;
}

.prompter-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.speed-control {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}
.prompter-display {
  height: 150px;
  overflow: hidden;
  background: #1a1a2e;
  color: #fff;
  border-radius: 8px;
  margin-top: 12px;
  padding: 12px;
  position: relative;
}
.prompter-scroll {
  font-size: 18px;
  line-height: 1.8;
  white-space: pre-wrap;
}

.countdown-setter {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  margin-bottom: 12px;
}
.countdown-setter .van-field {
  flex: 1;
}
.countdown-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.countdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: var(--bg);
  border-radius: 8px;
}
.cd-info {
  flex: 1;
  display: flex;
  justify-content: space-between;
}
.cd-label {
  font-size: 13px;
}
.cd-time {
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cd-alert {
  color: #ee0a24;
}
.countdown-item .van-progress {
  flex: 1;
}

.checklist-card {
  padding: 12px;
}
.check-item {
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
}
.check-item:last-of-type {
  border-bottom: none;
}
.check-progress {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.danmaku-area {
  height: 150px;
  background: #1a1a2e;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  padding: 8px;
  margin-bottom: 8px;
}
.danmaku-msg {
  position: absolute;
  white-space: nowrap;
  color: #fff;
  font-size: 13px;
  padding: 2px 8px;
  animation: danmaku-move linear forwards;
  top: 0;
}
@keyframes danmaku-move {
  from { right: -200px; }
  to { right: 100%; }
}
.danmaku-controls {
  display: flex;
  gap: 8px;
}
</style>
