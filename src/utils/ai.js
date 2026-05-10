/**
 * AI API 调用模块
 * 支持配置自定义 API 端点，兼容 OpenAI 格式
 */

const DEFAULT_API_URL = 'https://api.openai.com/v1/chat/completions'
const DEFAULT_MODEL = 'gpt-3.5-turbo'

// 从本地存储获取配置
function getConfig() {
  const saved = localStorage.getItem('ai_config')
  if (saved) {
    try { return JSON.parse(saved) } catch { /* ignore */ }
  }
  return { apiUrl: DEFAULT_API_URL, apiKey: '', model: DEFAULT_MODEL }
}

export function saveConfig(config) {
  localStorage.setItem('ai_config', JSON.stringify(config))
}

export function getConfig_() {
  return getConfig()
}

/**
 * 调用 AI 生成内容
 */
export async function callAI(messages, options = {}) {
  const config = getConfig()
  
  if (!config.apiKey) {
    // 无 API Key 时使用本地模板生成
    return generateLocal(messages)
  }

  try {
    const response = await fetch(config.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`
      },
      body: JSON.stringify({
        model: options.model || config.model,
        messages,
        temperature: options.temperature || 0.8,
        max_tokens: options.maxTokens || 2000
      })
    })

    if (!response.ok) throw new Error(`API Error: ${response.status}`)
    const data = await response.json()
    return data.choices[0].message.content
  } catch (err) {
    console.warn('AI API 调用失败，使用本地生成:', err.message)
    return generateLocal(messages)
  }
}

/**
 * 生成直播脚本
 */
export async function generateScript(liveType, description, duration) {
  const messages = [
    {
      role: 'system',
      content: `你是一位资深直播策划师，擅长为各类直播制定详细脚本。请根据用户提供的直播类型、场景描述和时长，生成一份结构清晰的直播脚本。
输出格式为 JSON，包含以下字段：
{
  "title": "脚本标题",
  "summary": "脚本概述",
  "phases": [
    {
      "name": "阶段名称",
      "startTime": 起始分钟数,
      "endTime": 结束分钟数,
      "goal": "本阶段目标",
      "scripts": ["话术1", "话术2", "话术3"],
      "tips": ["提示1", "提示2"],
      "interactions": ["互动方式1", "互动方式2"]
    }
  ],
  "coldRescue": ["救场话术1", "救场话术2", "救场话术3", "救场话术4", "救场话术5"],
  "transitions": ["过渡话术1", "过渡话术2", "过渡话术3"]
}
确保脚本实用、节奏紧凑、避免冷场。`
    },
    {
      role: 'user',
      content: `直播类型：${liveType}\n场景描述：${description}\n直播时长：${duration}分钟`
    }
  ]

  const result = await callAI(messages, { maxTokens: 3000 })
  return parseScriptResult(result)
}

/**
 * 生成话术推荐
 */
export async function generatePhraseSuggestion(context, phase, situation) {
  const messages = [
    {
      role: 'system',
      content: '你是一位直播话术专家，根据当前直播的上下文和场景，推荐3-5句合适的话术。以 JSON 数组格式返回。'
    },
    {
      role: 'user',
      content: `当前上下文：${context}\n当前阶段：${phase}\n当前状况：${situation}`
    }
  ]

  const result = await callAI(messages)
  try {
    return JSON.parse(result)
  } catch {
    return getLocalPhrases(situation)
  }
}

function parseScriptResult(text) {
  try {
    // 尝试从文本中提取 JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
  } catch { /* fallback */ }
  
  // 如果 AI 返回的不是有效 JSON，使用本地模板
  return null
}

/**
 * 本地模板生成（离线兜底）
 */
function generateLocal(messages) {
  const userMsg = messages[messages.length - 1]?.content || ''
  const duration = parseInt(userMsg.match(/(\d+)分钟/)?.[1] || '60')
  const type = userMsg.match(/直播类型：(.+)/)?.[1] || '综合直播'
  
  return JSON.stringify({
    title: `${type}直播脚本`,
    summary: `一场${duration}分钟的${type}直播，节奏紧凑，互动丰富`,
    phases: generateLocalPhases(duration, type),
    coldRescue: [
      "感谢大家的耐心等待，接下来有更精彩的内容！",
      "来，我们一起玩个小游戏互动一下吧！",
      "大家有什么想问的，弹幕打出来，我来解答！",
      "我来分享一个小技巧，特别实用哦~",
      "稍等一下，我给大家准备了个小福利！"
    ],
    transitions: [
      "好，接下来我们进入下一个环节~",
      "刚才聊的那个话题很有意思，我再展开说说",
      "说到这个，我想到一个特别好玩的点",
      "大家准备好了吗？接下来是今天的重头戏！"
    ]
  })
}

function generateLocalPhases(duration, type) {
  const phases = []
  const unit = duration / 5

  phases.push({
    name: '暖场迎客',
    startTime: 0,
    endTime: Math.round(unit),
    goal: '吸引观众停留，建立互动氛围',
    scripts: [
      '大家好！欢迎来到直播间！',
      '新进来的朋友点个关注不迷路~',
      '今天给大家准备了超多精彩内容！',
      '来，先打个招呼，让我看看今天有哪些朋友来了~'
    ],
    tips: ['多念观众名字', '重复直播间主题', '引导关注'],
    interactions: ['点名欢迎新观众', '发起投票', '引导点赞']
  })

  phases.push({
    name: '话题引入',
    startTime: Math.round(unit),
    endTime: Math.round(unit * 2),
    goal: '切入核心话题，提供价值',
    scripts: [
      '今天我们要聊的是——',
      '先问大家一个问题，你们有没有遇到过这种情况？',
      '我之前也是这样，后来我发现了一个好方法...',
      '这个话题很多人都关心，我来给大家详细说说'
    ],
    tips: ['设置悬念', '讲故事引入', '与弹幕互动'],
    interactions: ['请弹幕回答问题', '分享相关经历', '收集观众意见']
  })

  phases.push({
    name: '核心内容',
    startTime: Math.round(unit * 2),
    endTime: Math.round(unit * 3),
    goal: '输出核心价值，深度互动',
    scripts: [
      '接下来是今天的重点内容，大家注意听~',
      '我给大家演示一下，很直观的',
      '这个方法我自己用了很久，效果特别好',
      '弹幕有朋友问到了XX，我来统一回答一下'
    ],
    tips: ['节奏适中', '注意互动频率', '关注弹幕问题'],
    interactions: ['弹幕答疑', '投票选择', '连麦互动']
  })

  phases.push({
    name: '互动高潮',
    startTime: Math.round(unit * 3),
    endTime: Math.round(unit * 4),
    goal: '提升直播间热度，制造高潮',
    scripts: [
      '现在我们来玩个小游戏！',
      '下面到了发福利的时间了！',
      '感谢大家的支持，我给大家准备了惊喜！',
      '点赞到XX，我就给大家再送一波福利！'
    ],
    tips: ['制造紧迫感', '引导分享', '提升互动数据'],
    interactions: ['抽奖/发福利', '弹幕游戏', '引导分享直播间']
  })

  phases.push({
    name: '收尾告别',
    startTime: Math.round(unit * 4),
    endTime: duration,
    goal: '完美收尾，引导关注下次直播',
    scripts: [
      '今天的直播快结束了，感谢大家的陪伴！',
      '没点关注的朋友记得点个关注哦',
      '明天同一时间，我们继续！',
      '最后还有什么想问的，赶紧弹幕打出来~'
    ],
    tips: ['预告下次内容', '引导关注', '表达感谢'],
    interactions: ['回答最后的问题', '预告下期', '引导关注']
  })

  return phases
}

function getLocalPhrases(situation) {
  const map = {
    '冷场': [
      '大家是不是在忙着看呢？弹幕走起来~',
      '我来给大家分享一个冷知识吧！',
      '有没有人想听我唱首歌？弹幕扣1！'
    ],
    '互动': [
      '这个问题问得好！',
      '弹幕打出来，我来给大家解答',
      '同意的朋友扣1，不同意的扣2'
    ],
    default: [
      '感谢大家的支持！',
      '有什么想说的弹幕告诉我~',
      '接下来还有更多精彩内容！'
    ]
  }
  return map[situation] || map.default
}
