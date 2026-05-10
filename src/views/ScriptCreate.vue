<template>
  <div class="page">
    <van-nav-bar title="创建直播脚本" left-arrow @click-left="$router.back()" />

    <div class="form-container">
      <!-- 步骤1: 选择直播类型 -->
      <div class="form-section">
        <div class="form-label">1. 选择直播类型</div>
        <div class="type-selector">
          <div
            v-for="t in liveTypes"
            :key="t.id"
            class="type-option"
            :class="{ active: form.type === t.id }"
            @click="form.type = t.id"
          >
            <span class="type-emoji">{{ t.icon }}</span>
            <span class="type-label">{{ t.name }}</span>
          </div>
        </div>
      </div>

      <!-- 步骤2: 描述场景 -->
      <div class="form-section">
        <div class="form-label">2. 描述直播场景</div>
        <van-field
          v-model="form.description"
          type="textarea"
          placeholder="例如：卖女装的，主要是连衣裙和半身裙，目标客户是25-35岁职场女性，风格偏优雅知性..."
          rows="4"
          maxlength="500"
          show-word-limit
          class="desc-input"
        />
      </div>

      <!-- 步骤3: 选择时长 -->
      <div class="form-section">
        <div class="form-label">3. 直播时长</div>
        <div class="duration-selector">
          <div
            v-for="d in durations"
            :key="d.value"
            class="duration-option"
            :class="{ active: form.duration === d.value }"
            @click="form.duration = d.value"
          >
            {{ d.label }}
          </div>
        </div>
      </div>

      <!-- 步骤4: 补充信息（可选） -->
      <div class="form-section">
        <div class="form-label">4. 补充信息 <span class="optional">（可选）</span></div>
        <van-field
          v-model="form.extra"
          type="textarea"
          placeholder="目标受众、特殊要求、品牌信息等..."
          rows="2"
          maxlength="200"
          show-word-limit
        />
      </div>

      <!-- AI 配置入口 -->
      <div class="ai-config-hint" @click="showAiConfig = true">
        <van-icon name="setting-o" />
        <span>AI接口配置（可选，不配置将使用本地智能模板）</span>
      </div>

      <!-- 生成按钮 -->
      <van-button
        type="primary"
        block
        round
        size="large"
        class="generate-btn"
        :loading="loading"
        :disabled="!canGenerate"
        loading-text="AI 正在生成脚本..."
        @click="generate"
      >
        🚀 生成直播脚本
      </van-button>
    </div>

    <!-- AI 配置弹窗 -->
    <van-popup v-model:show="showAiConfig" position="bottom" round :style="{ maxHeight: '60vh' }">
      <div class="ai-config-popup">
        <h3>AI 接口配置</h3>
        <p class="config-desc">配置 OpenAI 兼容的 API 接口，不配置则使用本地模板生成</p>
        <van-field v-model="aiConfig.apiUrl" label="API 地址" placeholder="https://api.openai.com/v1/chat/completions" />
        <van-field v-model="aiConfig.apiKey" label="API Key" type="password" placeholder="sk-..." />
        <van-field v-model="aiConfig.model" label="模型" placeholder="gpt-3.5-turbo" />
        <van-button type="primary" block round @click="saveAiConfig" style="margin-top: 16px">保存配置</van-button>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useScriptStore } from '../stores/script'
import { LIVE_TYPES, DURATION_OPTIONS } from '../utils/speech'
import { saveConfig, getConfig_ } from '../utils/ai'
import { showSuccessToast } from 'vant'

const router = useRouter()
const route = useRoute()
const scriptStore = useScriptStore()

const liveTypes = LIVE_TYPES
const durations = DURATION_OPTIONS
const loading = computed(() => scriptStore.loading)
const showAiConfig = ref(false)

const form = reactive({
  type: '',
  description: '',
  duration: 60,
  extra: ''
})

const aiConfig = reactive({
  apiUrl: '',
  apiKey: '',
  model: ''
})

onMounted(() => {
  if (route.query.type) {
    form.type = route.query.type
  }
  const config = getConfig_()
  aiConfig.apiUrl = config.apiUrl || ''
  aiConfig.apiKey = config.apiKey || ''
  aiConfig.model = config.model || ''
})

const canGenerate = computed(() => form.type && form.description.trim())

async function generate() {
  const typeName = LIVE_TYPES.find(t => t.id === form.type)?.name || form.type
  const fullDesc = form.description + (form.extra ? `\n补充：${form.extra}` : '')
  
  const script = await scriptStore.createScript(typeName, fullDesc, form.duration)
  if (script) {
    showSuccessToast('脚本生成成功！')
    router.push(`/script/${script.id}`)
  }
}

function saveAiConfig() {
  saveConfig({ ...aiConfig })
  showAiConfig.value = false
  showSuccessToast('配置已保存')
}
</script>

<style scoped>
.form-container {
  padding: 16px;
}

.form-section {
  margin-bottom: 20px;
}
.form-label {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 10px;
}
.optional {
  font-weight: 400;
  font-size: 12px;
  color: var(--text-secondary);
}

.type-selector {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}
.type-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 4px;
  border-radius: 10px;
  background: var(--card-bg);
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s;
}
.type-option.active {
  border-color: var(--primary);
  background: var(--primary-light);
}
.type-emoji {
  font-size: 24px;
}
.type-label {
  font-size: 11px;
  color: var(--text);
}

.duration-selector {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.duration-option {
  padding: 8px 20px;
  border-radius: 20px;
  background: var(--card-bg);
  font-size: 13px;
  cursor: pointer;
  border: 1px solid var(--border);
  transition: all 0.2s;
}
.duration-option.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

.desc-input :deep(.van-field__control) {
  min-height: 80px;
}

.ai-config-hint {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 12px;
  margin-bottom: 16px;
  background: #f0f9ff;
  border-radius: 8px;
  font-size: 12px;
  color: #1989fa;
  cursor: pointer;
}

.generate-btn {
  margin-top: 8px;
  height: 48px;
  font-size: 16px;
}

.ai-config-popup {
  padding: 20px;
}
.ai-config-popup h3 {
  font-size: 16px;
  margin-bottom: 8px;
}
.config-desc {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 16px;
}
</style>
