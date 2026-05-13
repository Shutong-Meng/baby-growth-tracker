import type { Baby } from '../types'
import { storage } from '../utils/storage'
import { getMilestonesForAge, getNextMilestones } from '../data/milestones'

interface Props {
  baby: Baby
}

export default function Home({ baby }: Props) {
  const ageMonths = storage.getBabyAge(baby)
  const upcomingMilestones = getNextMilestones(ageMonths, 3)
  const currentMilestones = getMilestonesForAge(ageMonths)

  const formatAge = () => {
    const years = Math.floor(ageMonths / 12)
    const months = ageMonths % 12
    if (years > 0) return `${years}岁${months}个月`
    return `${months}个月`
  }

  return (
    <div style={{ padding: '16px', paddingTop: '24px' }}>
      {/* 宝宝信息头部 */}
      <div className="card" style={{ marginBottom: '16px', background: 'linear-gradient(135deg, #FF8C9A 0%, #FFB4BC 100%)', color: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px' }}>
            {baby.gender === 'boy' ? '👦' : '👧'}
          </div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 4px 0' }}>{baby.name}</h1>
            <p style={{ fontSize: '14px', opacity: 0.9, margin: 0 }}>
              {formatAge()} · {baby.gender === 'boy' ? '小王子' : '小公主'}
            </p>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.25)', color: 'white', marginTop: '8px' }}>
              🌟 发育良好
            </span>
          </div>
        </div>
      </div>

      {/* 快捷记录 */}
      <div style={{ marginBottom: '16px' }}>
        <h2 className="section-title">✨ 今日待完成里程碑</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {upcomingMilestones.length > 0 ? upcomingMilestones.map(m => (
            <div key={m.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px' }}>
              <span style={{ fontSize: '28px' }}>
                {m.category === 'motor' ? '🏃' : m.category === 'language' ? '🗣️' : m.category === 'cognitive' ? '🧠' : '💝'}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '600', fontSize: '14px', marginBottom: '2px' }}>{m.title}</div>
                <div style={{ fontSize: '12px', color: '#8E8E8E' }}>{m.monthMin}-{m.monthMax}月龄</div>
              </div>
              <span className={`badge badge-${m.category === 'motor' ? 'blue' : m.category === 'language' ? 'pink' : m.category === 'cognitive' ? 'yellow' : 'green'}`}>
                {m.category === 'motor' ? '运动' : m.category === 'language' ? '语言' : m.category === 'cognitive' ? '认知' : '社交'}
              </span>
            </div>
          )) : (
            <div className="card" style={{ textAlign: 'center', padding: '32px', color: '#8E8E8E' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>🎉</div>
              <p>当前月龄段里程碑已全部达成！</p>
            </div>
          )}
        </div>
      </div>

      {/* 本月发育里程碑 */}
      <div style={{ marginBottom: '16px' }}>
        <h2 className="section-title">📋 当前月龄段里程碑</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
          {currentMilestones.slice(0, 4).map(m => (
            <div key={m.id} className="card" style={{ padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '32px', marginBottom: '6px' }}>
                {m.category === 'motor' ? '🏃' : m.category === 'language' ? '🗣️' : m.category === 'cognitive' ? '🧠' : '💝'}
              </div>
              <div style={{ fontWeight: '600', fontSize: '13px', marginBottom: '4px' }}>{m.title}</div>
              <div style={{ fontSize: '11px', color: '#8E8E8E' }}>{m.monthMin}-{m.monthMax}月龄</div>
            </div>
          ))}
        </div>
      </div>

      {/* 发育提醒 */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #E8F6FC 0%, #D4F1F9 100%)', borderLeft: '4px solid #7EC8E3' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <span style={{ fontSize: '24px' }}>💡</span>
          <div>
            <div style={{ fontWeight: '600', fontSize: '14px', color: '#2C5F7C', marginBottom: '4px' }}>科学育儿建议</div>
            <p style={{ fontSize: '13px', color: '#5A8A9E', margin: 0, lineHeight: '1.6' }}>
              3岁宝宝正处于语言爆发期，每天坚持亲子共读20分钟，能显著提升语言表达能力和词汇量。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}