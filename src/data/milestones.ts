import type { Milestone } from '../types'

export const milestones: Milestone[] = [
  { id: 'm36-1', monthMin: 36, monthMax: 38, category: 'motor', title: '能双脚交替跳', description: '可以双脚离地交替跳跃，平衡感明显提升', tips: ['多玩跳床游戏', '设置小障碍物跳跃练习', '户外草地奔跑'] },
  { id: 'm36-2', monthMin: 36, monthMax: 38, category: 'motor', title: '会骑三轮车', description: '能独立骑行三轮自行车，协调手脚配合', tips: ['选择安全的场地练习', '佩戴护具', '循序渐进，先推再骑'] },
  { id: 'm36-3', monthMin: 36, monthMax: 38, category: 'language', title: '说完整句子', description: '能用完整的句子表达想法，词汇量达到1000左右', tips: ['每天亲子共读', '鼓励复述故事', '开放式提问引导表达'] },
  { id: 'm36-4', monthMin: 36, monthMax: 38, category: 'cognitive', title: '理解数字概念', description: '能数到10，理解"1、2、3"的含义', tips: ['数数游戏', '实物对应练习', '生活场景数学（几个苹果）'] },
  { id: 'm36-5', monthMin: 36, monthMax: 38, category: 'social', title: '与其他孩子游戏', description: '开始与其他孩子互动游戏，有合作意识萌芽', tips: ['安排同龄孩子playdate', '引导分享玩具', '角色扮演游戏'] },
  { id: 'm36-6', monthMin: 36, monthMax: 40, category: 'cognitive', title: '认颜色、形状', description: '能识别红、黄、蓝等基本颜色，识别圆形、方形、三角形', tips: ['颜色形状卡片游戏', '积木分类练习', '生活中寻找颜色形状'] },
  { id: 'm36-7', monthMin: 36, monthMax: 40, category: 'language', title: '会提问"为什么"', description: '好奇心爆发，喜欢问为什么，理解因果关系', tips: ['认真回答每一个为什么', '反问引导思考', '一起查资料探索'] },
  { id: 'm36-8', monthMin: 36, monthMax: 42, category: 'motor', title: '会用剪刀', description: '能安全使用儿童剪刀，剪出简单形状', tips: ['专用儿童剪刀', '先剪纸条再剪图形', '监督指导下进行'] },
  { id: 'm36-9', monthMin: 36, monthMax: 42, category: 'cognitive', title: '拼简单拼图', description: '能完成4-6片拼图，理解部分与整体关系', tips: ['从少到多练习', '选择孩子感兴趣图案', '适时鼓励和引导'] },
  { id: 'm36-10', monthMin: 36, monthMax: 42, category: 'social', title: '自己洗手', description: '能独立用肥皂洗手，理解卫生重要性', tips: ['准备小凳子', '洗手歌引导20秒', '及时肯定鼓励'] },
  { id: 'm48-1', monthMin: 42, monthMax: 44, category: 'motor', title: '单脚站立', description: '能单脚站立5秒以上，平衡能力显著提升', tips: ['金鸡独立游戏', '舞蹈动作练习', '平衡木行走'] },
  { id: 'm48-2', monthMin: 42, monthMax: 44, category: 'language', title: '说儿歌、唱歌曲', description: '能背诵儿歌、唱儿童歌曲，发音更加清晰', tips: ['每天唱儿歌时间', '配合动作表演', '鼓励在家人面前展示'] },
  { id: 'm48-3', monthMin: 42, monthMax: 44, category: 'cognitive', title: '理解时间顺序', description: '理解"昨天、今天、明天"，能描述事情发生顺序', tips: ['日历认知', '日常作息规律化', '讲述今天发生的事'] },
  { id: 'm48-4', monthMin: 42, monthMax: 46, category: 'cognitive', title: '数数到20', description: '能准确数到20，理解数量对应关系', tips: ['跳绳数数', '上楼梯数数', '物品分类计数'] },
  { id: 'm48-5', monthMin: 42, monthMax: 46, category: 'social', title: '有固定玩伴', description: '有了亲密的小伙伴，开始有"最好的朋友"概念', tips: ['创造交友机会', '引导解决冲突', '邀请玩伴来家玩'] },
  { id: 'm48-6', monthMin: 42, monthMax: 46, category: 'motor', title: '接住大球', description: '能接住抛来的大球，手眼协调提升', tips: ['亲子抛接球游戏', '由近到远练习', '使用稍大的软球'] },
  { id: 'm48-7', monthMin: 42, monthMax: 48, category: 'cognitive', title: '画画人物', description: '画的人物开始有头、身体、手脚，能区分性别', tips: ['自由画画时间', '不纠正，只鼓励', '用画讲述故事'] },
  { id: 'm48-8', monthMin: 42, monthMax: 48, category: 'language', title: '复述5位数', description: '能复述5个以上随机数字，记忆力明显提升', tips: ['电话游戏', '数字接龙', '指令复述游戏'] },
  { id: 'm60-1', monthMin: 48, monthMax: 50, category: 'motor', title: '跳绳', description: '能连续跳绳，肢体协调性成熟', tips: ['先学空摇', '单人跳、多人跳', '跳绳比赛'] },
  { id: 'm60-2', monthMin: 48, monthMax: 50, category: 'language', title: '认字母、写名字', description: '能认26个字母，能尝试写自己名字', tips: ['字母卡片游戏', '描红练习', '名字创意写画'] },
  { id: 'm60-3', monthMin: 48, monthMax: 50, category: 'cognitive', title: '理解简单规则', description: '能理解游戏规则，遵守规则进行游戏', tips: ['棋类游戏', '团队竞技', '规则感建立'] },
  { id: 'm60-4', monthMin: 48, monthMax: 52, category: 'social', title: '情绪调节能力', description: '能识别自己和他人的情绪，有初步的情绪调节能力', tips: ['情绪命名游戏', '情绪角设置', '绘本引导'] },
  { id: 'm60-5', monthMin: 48, monthMax: 52, category: 'cognitive', title: '简单加减法', description: '能做10以内简单加减法，理解数字运算概念', tips: ['实物加减', '数学绘本', '生活场景应用'] },
  { id: 'm60-6', monthMin: 48, monthMax: 54, category: 'motor', title: '使用筷子', description: '能较熟练使用筷子，自理能力增强', tips: ['夹豆子游戏', '家庭用餐练习', '不强迫，多鼓励'] },
  { id: 'm60-7', monthMin: 48, monthMax: 54, category: 'language', title: '独立讲故事', description: '能独立编故事并讲述，有逻辑性', tips: ['看图说话', '续编故事', '表演故事'] },
  { id: 'm72-1', monthMin: 54, monthMax: 60, category: 'motor', title: '复杂运动', description: '能骑两轮自行车、游泳、攀爬等较复杂运动', tips: ['户外运动时间保证', '专业教练指导', '安全第一'] },
  { id: 'm72-2', monthMin: 54, monthMax: 60, category: 'cognitive', title: '阅读理解', description: '能独立阅读简单绘本，理解故事内容', tips: ['图书馆时间', '阅读习惯培养', '讨论故事情节'] },
  { id: 'm72-3', monthMin: 54, monthMax: 60, category: 'social', title: '团队合作', description: '能在小组活动中合作，有责任感和荣誉感', tips: ['团队项目', '家务分工', '志愿服务'] },
  { id: 'm72-4', monthMin: 54, monthMax: 60, category: 'language', title: '书写表达', description: '能书写简单句子，表达自己的想法', tips: ['日记习惯', '写信明信片', '自由写作鼓励'] },
]

export function getMilestonesForAge(months: number): Milestone[] {
  return milestones.filter(m => months >= m.monthMin && months <= m.monthMax)
}

export function getNextMilestones(months: number, count: number = 3): Milestone[] {
  return milestones.filter(m => m.monthMin > months).slice(0, count)
}

export function getPendingMilestones(months: number, achievedIds: string[]): Milestone[] {
  return milestones.filter(m => m.monthMin <= months && !achievedIds.includes(m.id))
}

export function getMilestonesByCategory(months: number, category: string): Milestone[] {
  return milestones.filter(m => m.monthMin <= months && m.category === category)
}

export function analyzeDevelopment(months: number, achievedIds: string[]): {
  level: 'excellent' | 'good' | 'normal' | 'needs-attention'
  percentage: number
} {
  const targetMilestones = milestones.filter(m => m.monthMin <= months)
  const achievedCount = targetMilestones.filter(m => achievedIds.includes(m.id)).length
  const percentage = targetMilestones.length > 0
    ? Math.round((achievedCount / targetMilestones.length) * 100)
    : 0
  let level: 'excellent' | 'good' | 'normal' | 'needs-attention'
  if (percentage >= 90) level = 'excellent'
  else if (percentage >= 70) level = 'good'
  else if (percentage >= 50) level = 'normal'
  else level = 'needs-attention'
  return { level, percentage }
}