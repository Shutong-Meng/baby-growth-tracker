import { useState } from 'react'
import type { Baby } from '../types'
import { storage } from '../utils/storage'

interface Props {
  baby: Baby
  onUpdate: (baby: Baby) => void
}

export default function Profile({ baby, onUpdate }: Props) {
  const ageMonths = storage.getBabyAge(baby)
  const records = storage.getRecords()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(baby.name)
  const [birthDate, setBirthDate] = useState(baby.birthDate)
  const [gender, setGender] = useState<'boy' | 'girl'>(baby.gender)

  const formatAge = () => {
    const years = Math.floor(ageMonths / 12)
    const months = ageMonths % 12
    return `${years}岁${months}个月`
  }

  const handleSave = () => {
    const updated = { ...baby, name, birthDate, gender }
    storage.setBaby(updated)
    onUpdate(updated)
    setEditing(false)
  }

  const handleClear = () => {
    if (confirm('确定要清除所有数据吗？此操作不可恢复。')) {
      localStorage.clear()
      window.location.reload()
    }
  }

  return (
    <div style={{ padding: '16px', paddingTop: '24px' }}>
      <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '16px' }}>我的</h1>

      <div className="card" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'linear-gradient(135deg, #FF8C9A, #FFB4BC)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', color: 'white' }}>
            {gender === 'boy' ? '👦' : '👧'}
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 4px 0' }}>{baby.name}</h2>
            <p style={{ fontSize: '14px', color: '#8E8E8E', margin: 0 }}>{formatAge()}</p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', textAlign: 'center' }}>
          <div style={{ padding: '12px', background: '#FFF9F5', borderRadius: '12px' }}>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#FF8C9A' }}>{records.length}</div>
            <div style={{ fontSize: '12px', color: '#8E8E8E' }}>记录次数</div>
          </div>
          <div style={{ padding: '12px', background: '#FFF9F5', borderRadius: '12px' }}>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#7EC8E3' }}>{records.flatMap(r => r.milestones).length}</div>
            <div style={{ fontSize: '12px', color: '#8E8E8E' }}>里程碑</div>
          </div>
          <div style={{ padding: '12px', background: '#FFF9F5', borderRadius: '12px' }}>
            <div style={{ fontSize: '22px', fontWeight: '700', color: '#6BCB77' }}>{new Set(records.filter(r => r.height).map(r => r.height)).size}</div>
            <div style={{ fontSize: '12px', color: '#8E8E8E' }}>身高记录</div>
          </div>
        </div>
      </div>

      {editing ? (
        <div className="card" style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>编辑信息</h3>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '13px', color: '#8E8E8E', display: 'block', marginBottom: '4px' }}>名字</label>
            <input value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #E8E8E8', fontSize: '14px', boxSizing: 'border-box' }} />
          </div>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '13px', color: '#8E8E8E', display: 'block', marginBottom: '4px' }}>出生日期</label>
            <input type="date" value={birthDate} onChange={e => setBirthDate(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1.5px solid #E8E8E8', fontSize: '14px', boxSizing: 'border-box' }} />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', color: '#8E8E8E', display: 'block', marginBottom: '4px' }}>性别</label>
            <div style={{ display: 'flex', gap: '12px' }}>
              {(['boy', 'girl'] as const).map(g => (
                <button key={g} onClick={() => setGender(g)} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: gender === g ? '2px solid #7EC8E3' : '1.5px solid #E8E8E8', background: gender === g ? '#E8F6FC' : 'white', fontSize: '14px', cursor: 'pointer' }}>👦 男宝</button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setEditing(false)} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1.5px solid #E8E8E8', background: 'white', fontSize: '14px', cursor: 'pointer' }}>取消</button>
            <button className="btn-primary" onClick={handleSave} style={{ flex: 1, fontSize: '14px', padding: '10px' }}>保存</button>
          </div>
        </div>
      ) : (
        <button className="btn-primary" onClick={() => setEditing(true)} style={{ width: '100%', marginBottom: '16px', background: 'white', color: '#FF8C9A', border: '2px solid #FF8C9A' }}>
          编辑宝宝信息
        </button>
      )}

      <div className="card" style={{ marginBottom: '16px', padding: '0' }}>
        <button style={{ width: '100%', padding: '16px', background: 'none', border: 'none', borderBottom: '1px solid #F5F5F5', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
          <span style={{ fontSize: '15px' }}>📖 使用说明</span>
          <span style={{ color: '#8E8E8E' }}>›</span>
        </button>
        <button style={{ width: '100%', padding: '16px', background: 'none', border: 'none', borderBottom: '1px solid #F5F5F5', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
          <span style={{ fontSize: '15px' }}>🔔 发育提醒</span>
          <span style={{ color: '#8E8E8E' }}>›</span>
        </button>
        <button onClick={handleClear} style={{ width: '100%', padding: '16px', background: 'none', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
          <span style={{ fontSize: '15px', color: '#FF8C9A' }}>🗑️ 清除所有数据</span>
          <span style={{ color: '#8E8E8E' }}>›</span>
        </button>
      </div>

      <div style={{ textAlign: 'center', color: '#8E8E8E', fontSize: '12px', padding: '16px' }}>
        <p style={{ margin: '0 0 4px 0' }}>宝宝成长追踪 v1.0</p>
        <p style={{ margin: 0 }}>用 AI 陪伴每一刻成长 💕</p>
      </div>
    </div>
  )
}