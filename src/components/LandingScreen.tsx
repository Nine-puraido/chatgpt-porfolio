import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface LandingScreenProps {
  onComplete: () => void
}

const LandingScreen = ({ onComplete }: LandingScreenProps) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [showParticles, setShowParticles] = useState(false)

  const steps = [
    "Initializing ChatGPT Portfolio...",
    "Loading Kaung Htet Naing's profile...",
    "Preparing interactive experience...",
    "Welcome to my portfolio!"
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowParticles(true)
    }, 500)

    const stepTimer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1
        } else {
          setTimeout(onComplete, 2000)
          return prev
        }
      })
    }, 1500)

    return () => {
      clearTimeout(timer)
      clearInterval(stepTimer)
    }
  }, [onComplete])

  // Generate particles
  const particles = Array.from({ length: 50 }, (_, i) => i)

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 bg-gradient-to-br from-[#1a1a1a] via-[#212121] to-[#2d2d2d] flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background Particles */}
      {showParticles && (
        <div className="absolute inset-0">
          {particles.map((i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-60"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: 0,
              }}
              animate={{
                y: [null, -100, window.innerHeight + 100],
                scale: [0, 1, 0],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "linear",
              }}
            />
          ))}
        </div>
      )}

      {/* Glowing Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-green-500/20 rounded-full blur-xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto px-8">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            duration: 1,
            type: "spring",
            stiffness: 100,
            damping: 20
          }}
          className="mb-12"
        >
          <div className="relative mx-auto w-24 h-24 mb-6">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <div className="absolute inset-1 bg-[#212121] rounded-full flex items-center justify-center">
              <motion.div
                className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                KH
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-green-200 bg-clip-text text-transparent mb-4"
        >
          ChatGPT Portfolio
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-xl text-gray-300 mb-12"
        >
          Interactive experience with Kaung Htet Naing
        </motion.p>

        {/* Loading Steps */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="text-lg text-gray-200 flex items-center justify-center gap-3"
            >
              <motion.div
                className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              {steps[currentStep]}
            </motion.div>
          </AnimatePresence>

          {/* Progress Bar */}
          <div className="w-64 h-2 bg-gray-700 rounded-full mx-auto overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Floating Code Snippets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ delay: 1, duration: 2 }}
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          {[
            "const developer = 'Kaung Htet Naing'",
            "React.useEffect(() => {",
            "// Building amazing things",
            "return () => cleanup()",
            "}, [innovation])",
            "async function createPortfolio()",
            "TypeScript + React + ❤️"
          ].map((code, i) => (
            <motion.div
              key={i}
              className="absolute text-xs font-mono text-blue-400/30"
              style={{
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 80 + 10}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: Math.random() * 4 + 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            >
              {code}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Skip Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        whileHover={{ opacity: 1, scale: 1.05 }}
        transition={{ delay: 2 }}
        onClick={onComplete}
        className="absolute bottom-8 right-8 px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors border border-gray-600 rounded-lg hover:border-gray-400"
      >
        Skip intro →
      </motion.button>
    </motion.div>
  )
}

export default LandingScreen