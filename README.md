# 🎬 直播搭子 - AI智能直播辅助工具

## 项目简介

**直播搭子**是一款面向新主播的 AI 直播辅助 PWA 应用，解决冷场、话术缺失、节奏失控等痛点。

### 核心功能

| 功能 | 描述 |
|------|------|
| 🤖 AI脚本生成 | 输入直播类型+场景描述，AI自动生成完整脚本+时间线 |
| 🎯 实时直播辅助 | 计时器、阶段切换、话术卡片、进度追踪 |
| 🆘 冷场预警 | 超时无互动自动提醒，推送救场话术 |
| 💬 话术资源库 | 8大场景分类、40+精选话术、自定义收藏 |
| 📜 提词器 | 滚动显示话术，可调速度 |
| ⏰ 倒计时提醒 | 自定义时间节点提醒 |
| ✅ 开播清单 | 10项开播前必查事项 |
| 💬 弹幕模拟 | 模拟弹幕互动练习 |

### 跨平台支持

- **Android**：PWA 安装 / Capacitor 打包 APK
- **iOS**：PWA 添加到主屏幕 / Capacitor 打包 IPA
- **鸿蒙**：PWA / 华为快应用封装

---

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## AI 配置（可选）

应用默认使用**本地智能模板**生成脚本，无需配置即可使用。

如需接入 AI 大模型（效果更好），在"创建脚本"页面点击底部"AI接口配置"：
- **API 地址**：OpenAI 兼容接口地址
- **API Key**：你的密钥
- **模型**：如 gpt-3.5-turbo、gpt-4 等

---

## 打包为原生 APP

```bash
# 安装 Capacitor
npm install @capacitor/core @capacitor/cli

# 初始化
npx cap init "直播搭子" com.livestream.buddy

# 构建
npm run build

# 添加平台
npx cap add android
npx cap add ios

# 同步
npx cap sync

# 打开原生工程
npx cap open android
npx cap open ios
```

## 技术栈

- Vue 3 + Vite
- Vant 4（移动端UI）
- Pinia（状态管理）
- Vue Router
- IndexedDB（本地存储）
- PWA Service Worker
- Capacitor（原生打包，可选）

## 项目结构

```
src/
├── main.js          # 入口 + PWA 注册
├── App.vue          # 根组件 + 底部导航
├── router/          # 路由配置
├── stores/          # Pinia 状态管理
│   ├── script.js    # 脚本状态
│   ├── live.js      # 直播状态
│   └── phrases.js   # 话术库状态
├── views/           # 页面组件
│   ├── Home.vue         # 首页
│   ├── ScriptCreate.vue # 创建脚本
│   ├── ScriptDetail.vue # 脚本详情+时间线
│   ├── LiveIndex.vue    # 直播中心
│   ├── LiveAssist.vue   # 直播辅助（核心）
│   ├── PhraseLib.vue    # 话术库
│   ├── Toolbox.vue      # 工具箱
│   └── InstallGuide.vue # 安装引导
├── utils/           # 工具函数
│   ├── ai.js        # AI API 调用 + 本地模板
│   ├── db.js        # IndexedDB 封装
│   └── speech.js    # 话术数据 + 分类
└── styles/
    └── global.css   # 全局样式
```
