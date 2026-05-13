import { useState } from 'react'
import type { Baby } from '../types'
import { storage } from '../utils/storage'

interface Props {
  onSetup: (baby: Baby) => void
}

export default function Setup({ onSetup }: Props) {
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [gender, setGender] = useState<'boy' | 'girl'>('boy')

  const handleSubmit = () => {
    if (!name || !birthDate) return
    const baby: Baby = { name, birthDate, gender }
    storage.setBaby(baby)
    onSetup(baby)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', background: 'linear-gradient(135deg, #FFF9F5 0%, #FFE4E8 100%)' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>👶</div>
        <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#3D3D3D', marginBottom: '8px' }}>宝宝成长追踪</h1>
        <p style={{ color: '#8E8E8E', fontSize: '15px' }}>记录宝贝每一步成长</p>
      </div>

      <div className="card" style={{ width: '100%', maxWidth: '360px' }}>
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px' }}>{gender === 'boy' ? '👦' : '👧'}</div>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '12px' }}>
            {(['boy', 'girl'] as const).map(g => (
              <button
                key={g}
                onClick={() => setGender(g)}
                style={{
                  padding: '8px 20px',
                  borderRadius: '20px',
                  border: gender === g ? '2px solid #FF8C9A' : '2px solid #E0E0E0',
                  background: gender === g ? '#FFF0F2' : 'white',
                  color: gender === g ? '#FF8C9A' : '#8E8E8E',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                {g === 'boy' ? '男宝' : '女宝'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '13px', color: '#8E8E8E', marginBottom: '6px', fontWeight: '500' }}>宝宝名字</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="请输入宝宝名字"
            style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1.5px solid #E8E8E8', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '13px', color: '#8E8E8E', marginBottom: '6px', fontWeight: '500' }}>出生日期</label>
          <input
            type="date"
            value={birthDate}
            onChange={e => setBirthDate(e.target.value)}
            max={today}
            style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1.5px solid #E8E8E8', fontSize: '15px', outline: 'none', boxSizing: 'border-box' }}
          />
        </div>

        <button
          className="btn-primary"
          onClick={handleSubmit}
          disabled={!name || !birthDate}
          style={{ width: '100%', opacity: !name || !birthDate ? 0.5 : 1 }}
        >
          开始记录
        </button>
      </div>
    </div>
  )
}