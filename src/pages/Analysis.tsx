import { useState } from 'react'
import type { Baby } from '../types'
import { storage } from '../utils/storage'
import { analyzeDevelopment, getMilestonesForAge, getMilestonesByCategory } from '../data/milestones'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

interface Props {
  baby: Baby
}

export default function Analysis({ baby }: Props) {
  const ageMonths = storage.getBabyAge(baby)
  const records = storage.getRecords()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const achievedIds = records.flatMap(r => r.milestones)
  const analysis = analyzeDevelopment(ageMonths, achievedIds)
  const allMilestones = getMilestonesForAge(ageMonths)

  // 身高体重曲线数据
  const growthData = records
    .filter(r => r.height || r.weight)
    .map(r => ({
      date: r.date.slice(5),
      height: r.height,
      weight: r.weight,
    }))
    .reverse()

  const levelInfo = {
    excellent: { label: '优秀', color: '#6BCB77', emoji: '🌟', desc: '发育超前，继续保持！' },
    good: { label: '良好', color: '#7EC8E3', emoji: '👍', desc: '发育正常，加油！' },
    normal: { label: '正常', color: '#FFD93D', emoji: '💪', desc: '发育稳步推进' },
    'needs-attention': { label: '需关注', color: '#FF8C9A', emoji: '👀', desc: '建议增加互动练习' },
  }

  const level = levelInfo[analysis.level]

  return (
    <div style={{ padding: '16px', paddingTop: '24px' }}>
      <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '16px' }}>发育分析</h1>

      {/* AI 分析结果卡片 */}
      <div className="card" style={{ marginBottom: '16px', textAlign: 'center', padding: '24px' }}>
        <div style={{ fontSize: '48px', marginBottom: '8px' }}>{level.emoji}</div>
        <div style={{ fontSize: '28px', fontWeight: '700', color: level.color, marginBottom: '4px' }}>{level.label}</div>
        <div style={{ fontSize: '14px', color: '#8E8E8E', marginBottom: '16px' }}>{level.desc}</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
          <div style={{ width: '120px', height: '120px', position: 'relative' }}>
            <svg viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="#F0F0F0" strokeWidth="10" />
              <circle cx="60" cy="60" r="50" fill="none" stroke={level.color} strokeWidth="10"
                strokeDasharray={`${analysis.percentage * 3.14} 314`} strokeLinecap="round" />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '28px', fontWeight: '700', color: level.color }}>{analysis.percentage}%</span>
            </div>
          </div>
        </div>
        <p style={{ fontSize: '13px', color: '#8E8E8E', margin: '8px 0 0 0' }}>
          已达成 {allMilestones.length} 个里程碑中的 {achievedIds.filter(id => allMilestones.some(m => m.id === id)).length} 个
        </p>
      </div>

      {/* 分类查看 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
        {['all', 'motor', 'language', 'cognitive', 'social'].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '6px 16px', borderRadius: '16px', fontSize: '13px', whiteSpace: 'nowrap',
              border: selectedCategory === cat ? 'none' : '1.5px solid #E8E8E8',
              background: selectedCategory === cat ? '#FF8C9A' : 'white',
              color: selectedCategory === cat ? 'white' : '#8E8E8E',
              cursor: 'pointer',
            }}
          >
            {cat === 'all' ? '全部' : cat === 'motor' ? '🏃运动' : cat === 'language' ? '🗣️语言' : cat === 'cognitive' ? '🧠认知' : '💝社交'}
          </button>
        ))}
      </div>

      {/* 里程碑列表 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
        {(selectedCategory === 'all' ? allMilestones : getMilestonesByCategory(ageMonths, selectedCategory)).map(m => {
          const achieved = achievedIds.includes(m.id)
          return (
            <div key={m.id} className="card" style={{
              display: 'flex', alignItems: 'flex-start', gap: '12px',
              opacity: achieved ? 1 : 0.7,
              borderLeft: achieved ? '4px solid #6BCB77' : '4px solid #E8E8E8',
            }}>
              <span style={{ fontSize: '24px' }}>{achieved ? '✅' : '⬜'}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '4px' }}>{m.title}</div>
                <div style={{ fontSize: '12px', color: '#8E8E8E', lineHeight: '1.5' }}>{m.description}</div>
                {!achieved && m.tips.length > 0 && (
                  <div style={{ marginTop: '8px', padding: '8px 12px', background: '#FFF9F5', borderRadius: '8px', fontSize: '12px', color: '#8E8E8E' }}>
                    💡 建议：{m.tips[0]}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* 身高体重曲线 */}
      {growthData.length > 1 && (
        <div className="card">
          <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '16px' }}>📈 成长曲线</h3>
          <div style={{ height: '180px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <XAxis dataKey="date" fontSize={11} tickLine={false} />
                <YAxis fontSize={11} tickLine={false} />
                <Tooltip />
                {growthData[0].height && <Line type="monotone" dataKey="height" stroke="#7EC8E3" strokeWidth={2} dot={{ fill: '#7EC8E3' }} name="身高(cm)" />}
                {growthData[0].weight && <Line type="monotone" dataKey="weight" stroke="#FF8C9A" strokeWidth={2} dot={{ fill: '#FF8C9A' }} name="体重(kg)" />}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {growthData.length <= 1 && (
        <div className="card" style={{ textAlign: 'center', padding: '32px', color: '#8E8E8E' }}>
          <div style={{ fontSize: '40px', marginBottom: '8px' }}>📊</div>
          <p style={{ fontSize: '14px', margin: 0 }}>记录2次以上身高体重即可生成成长曲线</p>
        </div>
      )}
    </div>
  )
}