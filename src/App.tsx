import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Record from './pages/Record'
import Analysis from './pages/Analysis'
import Profile from './pages/Profile'
import Setup from './pages/Setup'
import TabBar from './components/TabBar'
import { useState, useEffect } from 'react'
import type { Baby } from './types'
import { storage } from './utils/storage'

function App() {
  const [baby, setBaby] = useState<Baby | null>(null)

  useEffect(() => {
    const storedBaby = storage.getBaby()
    setBaby(storedBaby)
  }, [])

  if (!baby) {
    return <Setup onSetup={(b) => setBaby(b)} />
  }

  return (
    <BrowserRouter>
      <div className="page-container" style={{ paddingBottom: '80px' }}>
        <Routes>
          <Route path="/" element={<Home baby={baby} />} />
          <Route path="/record" element={<Record baby={baby} />} />
          <Route path="/analysis" element={<Analysis baby={baby} />} />
          <Route path="/profile" element={<Profile baby={baby} onUpdate={setBaby} />} />
        </Routes>
        <TabBar />
      </div>
    </BrowserRouter>
  )
}

export default App