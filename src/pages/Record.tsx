import { useState } from 'react'
import type { Baby, GrowthRecord } from '../types'
import { storage } from '../utils/storage'

interface Props {
  baby?: Baby
}

const milestoneOptions = [
  '双脚交替跳', '会骑三轮车', '说完整句子', '理解数字概念',
  '与其他孩子游戏', '认颜色、形状', '会提问"为什么"', '会用剪刀',
  '拼简单拼图', '自己洗手', '单脚站立', '说儿歌、唱歌曲',
  '理解时间顺序', '数数到20', '有固定玩伴', '接住大球', '画画人物',
  '跳绳', '认字母、写名字', '理解简单规则', '简单加减法', '使用筷子',
]

export default function Record(_props: Props) {
  const records = storage.getRecords()
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({
    height: '',
    weight: '',
    milestones: [] as string[],
    notes: '',
  })

  const handleSubmit = () => {
    const record: GrowthRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      height: form.height ? parseFloat(form.height) : undefined,
      weight: form.weight ? parseFloat(form.weight) : undefined,
      milestones: form.milestones,
      notes: form.notes,
    }
    storage.addRecord(record)
    setShowAdd(false)
    setForm({ height: '', weight: '', milestones: [], notes: '' })
    window.location.reload()
  }

  const toggleMilestone = (m: string) => {
    setForm(f => ({
      ...f,
      milestones: f.milestones.includes(m)
        ? f.milestones.filter(x => x !== m)
        : [...f.milestones, m],
    }))
  }

  return (
    <div style={{ padding: '16px', paddingTop: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '700' }}>成长记录</h1>
        <button className="btn-primary" onClick={() => setShowAdd(true)} style={{ padding: '8px 20px', fontSize: '13px' }}>
          + 添加记录
        </button>
      </div>

      {showAdd && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'flex-end' }}>
          <div style={{ background: 'white', borderRadius: '24px 24px 0 0', padding: '24px', maxHeight: '85vh', overflowY: 'auto', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700' }}>添加今日记录</h2>
              <button onClick={() => setShowAdd(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div>
                <label style={{ fontSize: '13px', color: '#8E8E8E', display: 'block', marginBottom: '6px' }}>身高 (cm)</label>
                <input type="number" value={form.height} onChange={e => setForm(f => ({ ...f, height: e.target.value }))} placeholder="如 95" style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1.5px solid #E8E8E8', fontSize: '15px', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', color: '#8E8E8E', display: 'block', marginBottom: '6px' }}>体重 (kg)</label>
                <input type="number" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} placeholder="如 14.5" style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1.5px solid #E8E8E8', fontSize: '15px', boxSizing: 'border-box' }} />
              </div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '10px' }}>达成里程碑</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {milestoneOptions.map(m => (
                  <button key={m} onClick={() => toggleMilestone(m)} style={{ padding: '6px 14px', borderRadius: '16px', fontSize: '12px', border: form.milestones.includes(m) ? '1.5px solid #FF8C9A' : '1.5px solid #E8E8E8', background: form.milestones.includes(m) ? '#FFF0F2' : 'white', color: form.milestones.includes(m) ? '#FF8C9A' : '#8E8E8E', cursor: 'pointer' }}>
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontSize: '13px', color: '#8E8E8E', display: 'block', marginBottom: '6px' }}>备注</label>
              <textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="记录今天特别的时刻..." rows={3} style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1.5px solid #E8E8E8', fontSize: '14px', resize: 'none', boxSizing: 'border-box' }} />
            </div>
            <button className="btn-primary" onClick={handleSubmit} style={{ width: '100%' }}>保存记录</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {records.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '48px 24px', color: '#8E8E8E' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📝</div>
            <p style={{ fontSize: '15px', marginBottom: '16px' }}>还没有记录哦</p>
            <p style={{ fontSize: '13px', margin: 0 }}>点击右上角添加第一条记录吧</p>
          </div>
        ) : (
          records.slice().reverse().map(r => (
            <div key={r.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontWeight: '600', fontSize: '15px' }}>{r.date}</span>
                <button onClick={() => { storage.deleteRecord(r.id); window.location.reload() }} style={{ background: 'none', border: 'none', color: '#FF8C9A', fontSize: '12px', cursor: 'pointer' }}>删除</button>
              </div>
              {(r.height || r.weight) && (
                <div style={{ display: 'flex', gap: '16px', marginBottom: '10px' }}>
                  {r.height && <span style={{ fontSize: '13px', color: '#8E8E8E' }}>身高 <strong style={{ color: '#3D3D3D' }}>{r.height}cm</strong></span>}
                  {r.weight && <span style={{ fontSize: '13px', color: '#8E8E8E' }}>体重 <strong style={{ color: '#3D3D3D' }}>{r.weight}kg</strong></span>}
                </div>
              )}
              {r.milestones.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {r.milestones.map(m => <span key={m} className="badge badge-pink">{m}</span>)}
                </div>
              )}
              {r.notes && <p style={{ fontSize: '13px', color: '#8E8E8E', margin: '8px 0 0 0', lineHeight: '1.5' }}>{r.notes}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}