import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import LandingScreen from './components/LandingScreen'

function App() {
  const [currentSection, setCurrentSection] = useState('home')
  const [showLanding, setShowLanding] = useState(true)

  const handleLandingComplete = () => {
    setShowLanding(false)
  }

  return (
    <div className="flex h-screen bg-[#212121] text-white overflow-hidden">
      <AnimatePresence mode="wait">
        {showLanding ? (
          <LandingScreen key="landing" onComplete={handleLandingComplete} />
        ) : (
          <>
            <Sidebar currentSection={currentSection} onSectionChange={setCurrentSection} />
            <ChatArea currentSection={currentSection} />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App