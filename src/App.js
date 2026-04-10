import React, { useState } from 'react'
import Splash from './pages/Splash'
import Card from './pages/Card'
import BackPage from './pages/choice'
import SceneOne from './pages/SceneOne'

export default function App() {
  const [view, setView] = useState('splash') // 'splash' | 'card' | 'back'

  return (
    <div className="app-root">
      {view === 'splash' && (
        <Splash onContinue={() => setView('card')} onBack={() => setView('back')} />
      )}

      {view === 'card' && (
        <Card onBack={() => setView('splash')} />
      )}

      {view === 'back' && (
        <BackPage onClose={() => setView('splash')} />
      )}

      {view === 'sceneOne' && (
        <SceneOne onClose={() => setView('splash')} />
      )}
    </div>
  )
}
