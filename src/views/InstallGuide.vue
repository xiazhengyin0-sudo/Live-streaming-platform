<template>
  <div class="page">
    <van-nav-bar title="安装与跨平台" />

    <div class="card intro-card">
      <h2>📱 将"直播搭子"安装到手机</h2>
      <p>本应用为 PWA（渐进式 Web 应用），可直接安装到安卓、苹果和鸿蒙手机上，获得类似原生 APP 的体验。</p>
    </div>

    <!-- 安卓 -->
    <div class="section-title">🤖 安卓手机安装</div>
    <div class="card">
      <div class="step" v-for="(s, i) in androidSteps" :key="i">
        <div class="step-num">{{ i + 1 }}</div>
        <div class="step-content">
          <div class="step-title">{{ s.title }}</div>
          <div class="step-desc">{{ s.desc }}</div>
        </div>
      </div>
      <van-button type="primary" round block size="small" @click="installPWA" style="margin-top: 12px">
        立即安装到桌面
      </van-button>
    </div>

    <!-- iOS -->
    <div class="section-title">🍎 苹果手机安装</div>
    <div class="card">
      <div class="step" v-for="(s, i) in iosSteps" :key="i">
        <div class="step-num">{{ i + 1 }}</div>
        <div class="step-content">
          <div class="step-title">{{ s.title }}</div>
          <div class="step-desc">{{ s.desc }}</div>
        </div>
      </div>
    </div>

    <!-- 鸿蒙 -->
    <div class="section-title">🌙 鸿蒙系统安装</div>
    <div class="card">
      <div class="step" v-for="(s, i) in harmonySteps" :key="i">
        <div class="step-num">{{ i + 1 }}</div>
        <div class="step-content">
          <div class="step-title">{{ s.title }}</div>
          <div class="step-desc">{{ s.desc }}</div>
        </div>
      </div>
    </div>

    <!-- Capacitor 打包 -->
    <div class="section-title">📦 原生 APP 打包（进阶）</div>
    <div class="card">
      <p class="adv-desc">如需发布到应用商店，可使用 Capacitor 打包为原生 APP：</p>
      <div class="code-block">
        <pre># 1. 安装 Capacitor
npm install @capacitor/core @capacitor/cli

# 2. 初始化
npx cap init "直播搭子" com.livestream.buddy

# 3. 构建项目
npm run build

# 4. 添加平台
npx cap add android
npx cap add ios

# 5. 同步代码
npx cap sync

# 6. 打开原生项目
npx cap open android   # 用 Android Studio 打开
npx cap open ios       # 用 Xcode 打开</pre>
      </div>
      <p class="adv-desc" style="margin-top: 12px">鸿蒙适配：将构建产物放入 HarmonyOS Web 混合开发模板中，或使用 QuickApp 标准封装。</p>
    </div>

    <!-- 当前安装状态 -->
    <div class="card" v-if="isInstalled">
      <van-icon name="passed" color="#07c160" size="20" />
      <span style="margin-left: 8px; color: #07c160; font-weight: 600;">已安装为 PWA 应用</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showToast } from 'vant'

const isInstalled = ref(false)
let deferredPrompt = null

onMounted(() => {
  // 检测是否已安装
  if (window.matchMedia('(display-mode: standalone)').matches) {
    isInstalled.value = true
  }

  // 捕获安装提示事件
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt = e
  })
})

async function installPWA() {
  if (deferredPrompt) {
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      showToast('安装成功！')
      isInstalled.value = true
    }
    deferredPrompt = null
  } else {
    showToast('请使用浏览器菜单中的"添加到主屏幕"功能')
  }
}

const androidSteps = [
  { title: '用 Chrome 打开本站', desc: '在手机 Chrome 浏览器中访问直播搭子网址' },
  { title: '点击菜单按钮 ⋮', desc: '点击浏览器右上角的三个点菜单' },
  { title: '选择"添加到主屏幕"', desc: '在菜单中找到"添加到主屏幕"或"安装应用"选项' },
  { title: '确认安装', desc: '点击"安装"，应用图标将出现在桌面' }
]

const iosSteps = [
  { title: '用 Safari 打开本站', desc: '在 iPhone 上使用 Safari 浏览器访问' },
  { title: '点击分享按钮 📤', desc: '点击底部的分享按钮（方框+向上箭头）' },
  { title: '选择"添加到主屏幕"', desc: '在分享菜单中滑动找到该选项' },
  { title: '点击"添加"', desc: '应用图标将出现在主屏幕，体验类似原生 APP' }
]

const harmonySteps = [
  { title: '用浏览器打开本站', desc: '在鸿蒙系统浏览器中访问' },
  { title: '点击菜单 → 添加到桌面', desc: '选择"添加到桌面"或"创建快捷方式"' },
  { title: '从桌面启动', desc: '应用将以全屏模式运行，体验接近原生' },
  { title: '替代方案', desc: '也可通过华为快应用标准封装为快应用' }
]
</script>

<style scoped>
.intro-card {
  text-align: center;
}
.intro-card h2 {
  font-size: 18px;
  margin-bottom: 8px;
}
.intro-card p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.step {
  display: flex;
  gap: 12px;
  margin-bottom: 14px;
  align-items: flex-start;
}
.step:last-child {
  margin-bottom: 0;
}
.step-num {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
}
.step-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 2px;
}
.step-desc {
  font-size: 12px;
  color: var(--text-secondary);
}

.adv-desc {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}
.code-block {
  background: #1a1a2e;
  border-radius: 8px;
  padding: 12px;
  overflow-x: auto;
}
.code-block pre {
  color: #a6e22e;
  font-size: 12px;
  line-height: 1.6;
  font-family: 'Courier New', monospace;
  white-space: pre-wrap;
}
</style>
