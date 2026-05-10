/**
 * 话术数据与分类
 */

// 直播类型
export const LIVE_TYPES = [
  { id: 'shopping', name: '带货直播', icon: '🛒', color: '#ff6034' },
  { id: 'entertainment', name: '娱乐直播', icon: '🎭', color: '#7232dd' },
  { id: 'gaming', name: '游戏直播', icon: '🎮', color: '#07c160' },
  { id: 'knowledge', name: '知识分享', icon: '📚', color: '#1989fa' },
  { id: 'food', name: '美食直播', icon: '🍜', color: '#ff976a' },
  { id: 'music', name: '音乐直播', icon: '🎵', color: '#f5222d' },
  { id: 'outdoor', name: '户外直播', icon: '🏕️', color: '#52c41a' },
  { id: 'chat', name: '聊天互动', icon: '💬', color: '#faad14' },
  { id: 'pet', name: '萌宠直播', icon: '🐱', color: '#eb2f96' },
  { id: 'fitness', name: '健身直播', icon: '💪', color: '#13c2c2' }
]

// 场景分类
export const SCENE_CATEGORIES = [
  { id: 'opening', name: '开场白', icon: '🎤', desc: '直播开始时的欢迎与暖场' },
  { id: 'warming', name: '暖场互动', icon: '🔥', desc: '吸引观众停留，活跃气氛' },
  { id: 'transition', name: '话题过渡', icon: '🔄', desc: '自然切换话题与环节' },
  { id: 'interaction', name: '观众互动', icon: '🤝', desc: '回应弹幕，增强参与感' },
  { id: 'promotion', name: '促单转化', icon: '💰', desc: '引导下单，提升转化' },
  { id: 'closing', name: '结尾告别', icon: '👋', desc: '完美收尾，引导关注' },
  { id: 'cold_rescue', name: '冷场救急', icon: '🆘', desc: '化解尴尬，重新暖场' },
  { id: 'crisis', name: '突发应对', icon: '⚡', desc: '处理意外情况的应急话术' }
]

// 默认话术库
export const DEFAULT_PHRASES = {
  opening: [
    { id: 'o1', content: '大家好！欢迎来到我的直播间，今天给大家准备了超多精彩内容！', tags: ['通用', '热情'] },
    { id: 'o2', content: '家人们好呀！点点关注不迷路，今天有惊喜哦~', tags: ['亲切', '引导关注'] },
    { id: 'o3', content: '终于开播啦！等好久了吧？今天我们聊点有意思的！', tags: ['轻松', '互动'] },
    { id: 'o4', content: '新朋友老朋友们好！进来的扣个1让我看到你们！', tags: ['互动', '暖场'] },
    { id: 'o5', content: '欢迎各位！今天这场直播绝对值得你留下来看完！', tags: ['自信', '吸引'] },
    { id: 'o6', content: '嗨~我又来啦！想我了吗？弹幕打个"想"~', tags: ['亲切', '轻松'] }
  ],
  warming: [
    { id: 'w1', content: '刚进来的朋友别走，后面有福利！先点个关注~', tags: ['留人', '引导关注'] },
    { id: 'w2', content: '来来来，大家先打个招呼，让我认识一下你们~', tags: ['互动', '破冰'] },
    { id: 'w3', content: '今天直播间人数还不多，正好大家可以多互动，我都会回的！', tags: ['亲切', '鼓励互动'] },
    { id: 'w4', content: '我看有朋友从XX来的，欢迎！你们那边现在几点了？', tags: ['关心', '话题'] },
    { id: 'w5', content: '大家点点赞，赞到1万我给大家表演个才艺！', tags: ['激励', '才艺'] }
  ],
  transition: [
    { id: 't1', content: '好，聊完这个我们进入下一个话题~', tags: ['自然', '标准'] },
    { id: 't2', content: '说到这个我突然想到一个特别好玩的点...', tags: ['悬念', '吸引'] },
    { id: 't3', content: '刚才那个话题很有意思，但接下来这个更精彩！', tags: ['期待', '高潮'] },
    { id: 't4', content: '休息一下，大家喝口水，接下来是重头戏！', tags: ['预告', '节奏'] },
    { id: 't5', content: '我看弹幕有朋友想了解XX，那我们就来聊聊这个！', tags: ['互动', '弹幕驱动'] }
  ],
  interaction: [
    { id: 'i1', content: '这位朋友说得太对了！来给你点个赞', tags: ['认同', '鼓励'] },
    { id: 'i2', content: '好问题！我来给大家详细解释一下', tags: ['专业', '解答'] },
    { id: 'i3', content: '弹幕扣1的比较多，那就按大家说的来！', tags: ['民主', '参与感'] },
    { id: 'i4', content: '哈哈这位朋友太有才了！大家看到弹幕了吗？', tags: ['幽默', '展示'] },
    { id: 'i5', content: '感谢XX的礼物！太感谢了！大家也给TA点个赞！', tags: ['感谢', '激励'] }
  ],
  promotion: [
    { id: 'p1', content: '这个真的性价比超高的，我自己都在用！', tags: ['自用', '信任'] },
    { id: 'p2', content: '今天直播间专属价，只有现在这个价格，错过就没了！', tags: ['紧迫', '专属'] },
    { id: 'p3', content: '拍了的扣"已拍"，我来看看有多少人抢到了！', tags: ['从众', '互动'] },
    { id: 'p4', content: '这个库存不多了，想要的赶紧下手！', tags: ['稀缺', '紧迫'] },
    { id: 'p5', content: '不满意包退！完全不用担心，放心拍！', tags: ['保障', '消除顾虑'] }
  ],
  closing: [
    { id: 'c1', content: '今天的直播就到这里啦，感谢大家的陪伴！', tags: ['感恩', '温馨'] },
    { id: 'c2', content: '明天同一时间，我们不见不散！记得关注哦~', tags: ['预告', '引导关注'] },
    { id: 'c3', content: '最后还有什么想问的？抓紧时间弹幕打出来~', tags: ['互动', '挽留'] },
    { id: 'c4', content: '下期直播更精彩，一定不要错过！点关注不迷路！', tags: ['期待', '引导关注'] },
    { id: 'c5', content: '爱你们！拜拜~ 明天见！', tags: ['亲切', '轻松'] }
  ],
  cold_rescue: [
    { id: 'cr1', content: '来，我们玩个小游戏吧！我说一个字你们接下一个，看谁接得快！', tags: ['游戏', '互动'] },
    { id: 'cr2', content: '弹幕似乎安静了，大家是不是都在偷偷看呢？笑一下让我知道~', tags: ['轻松', '幽默'] },
    { id: 'cr3', content: '我来给大家讲个笑话吧...（自嘲一下也挺好的）', tags: ['幽默', '自嘲'] },
    { id: 'cr4', content: '这样吧，弹幕打个1，我给大家唱首歌/跳个舞！', tags: ['才艺', '激励'] },
    { id: 'cr5', content: '大家有什么想聊的话题？打在弹幕上我来安排！', tags: ['话题', '互动'] },
    { id: 'cr6', content: '稍等一下，我给大家准备了一个惊喜！', tags: ['悬念', '期待'] },
    { id: 'cr7', content: '有没有新来的朋友？打个招呼让我认识你~', tags: ['关注新人', '互动'] }
  ],
  crisis: [
    { id: 'cs1', content: '技术问题稍等一下，大家先聊聊天~', tags: ['技术故障', '安抚'] },
    { id: 'cs2', content: '每个人的看法不同，我尊重你的观点~', tags: ['黑粉', '化解'] },
    { id: 'cs3', content: '感谢提醒！我马上调整~', tags: ['建议', '接受'] },
    { id: 'cs4', content: '好吧好吧，你说得也有道理，不过...', tags: ['争议', '圆场'] },
    { id: 'cs5', content: '大家不要争吵，我们开开心心看直播~', tags: ['冲突', '调停'] }
  ]
}

// 时长选项
export const DURATION_OPTIONS = [
  { label: '30分钟', value: 30 },
  { label: '60分钟', value: 60 },
  { label: '90分钟', value: 90 },
  { label: '120分钟', value: 120 },
  { label: '180分钟', value: 180 }
]

// 生成唯一 ID
export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5)
}
