import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ChatMessage from './ChatMessage'
import TypingIndicator from './TypingIndicator'
import { chatData } from '../data/mockData'

interface ChatAreaProps {
  currentSection: string
}

const ChatArea = ({ currentSection }: ChatAreaProps) => {
  const [input, setInput] = useState('')
  const [displayedMessages, setDisplayedMessages] = useState<typeof chatData[string]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messages = chatData[currentSection] || []

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [displayedMessages, isTyping])

  useEffect(() => {
    setDisplayedMessages([])
    setCurrentMessageIndex(0)
    setIsTyping(false)
    
    // Start showing messages one by one
    const timer = setTimeout(() => {
      if (messages.length > 0) {
        setDisplayedMessages([messages[0]])
        if (messages.length > 1 && messages[1].role === 'assistant') {
          setTimeout(() => setIsTyping(true), 300)
          setTimeout(() => {
            setIsTyping(false)
            setDisplayedMessages(messages.slice(0, 2))
            setCurrentMessageIndex(1)
          }, 1200)
        }
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [currentSection])

  useEffect(() => {
    if (currentMessageIndex > 1 && currentMessageIndex < messages.length) {
      const timer = setTimeout(() => {
        if (messages[currentMessageIndex].role === 'assistant') {
          setIsTyping(true)
          setTimeout(() => {
            setIsTyping(false)
            setDisplayedMessages(messages.slice(0, currentMessageIndex + 1))
            setCurrentMessageIndex(currentMessageIndex + 1)
          }, 800)
        } else {
          setDisplayedMessages(messages.slice(0, currentMessageIndex + 1))
          setCurrentMessageIndex(currentMessageIndex + 1)
        }
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [currentMessageIndex, messages])

  const handleSend = () => {
    if (input.trim()) {
      // Add user message
      const newMessage = { role: 'user' as const, content: input }
      setDisplayedMessages([...displayedMessages, newMessage])
      setInput('')
      
      // Show typing indicator
      setTimeout(() => setIsTyping(true), 500)
      
      // Add AI response after delay
      setTimeout(() => {
        setIsTyping(false)
        const response = {
          role: 'assistant' as const,
          content: `I understand you're asking about "${input}". This is a portfolio demonstration, but in a real implementation, I would provide detailed information about Kaung Htet Naing based on your query. Feel free to explore the different sections using the sidebar to learn more about his experience, education, and skills!`
        }
        setDisplayedMessages(prev => [...prev, response])
      }, 2000)
    }
  }

  return (
    <div className="flex-1 flex flex-col relative">
      {/* Header */}
      <div className="border-b border-white/10 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold">ChatGPT Portfolio</h1>
            <motion.span 
              className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              Plus
            </motion.span>
          </div>
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4">
          <div className="py-8 space-y-6">
            <AnimatePresence mode="popLayout">
              {displayedMessages.map((message, index) => (
                <ChatMessage 
                  key={`${currentSection}-${index}`} 
                  message={message} 
                  index={index}
                  isAnimated={message.role === 'assistant' && index === displayedMessages.length - 1}
                />
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <TypingIndicator />
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/10 px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            className="relative flex items-center"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Message ChatGPT Portfolio..."
              className="w-full px-4 py-3 pr-12 rounded-xl bg-[#2f2f2f] border border-transparent focus:outline-none focus:border-white/20 resize-none transition-all"
              rows={1}
              style={{ minHeight: '44px', maxHeight: '200px' }}
            />
            <motion.button
              onClick={handleSend}
              disabled={!input.trim()}
              className={`absolute right-2 bottom-2.5 p-1.5 rounded-lg transition-all ${
                input.trim()
                  ? 'bg-white text-black hover:bg-gray-200'
                  : 'bg-white/10 text-gray-400'
              }`}
              whileHover={input.trim() ? { scale: 1.05 } : {}}
              whileTap={input.trim() ? { scale: 0.95 } : {}}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </motion.button>
          </motion.div>
          <motion.p 
            className="text-xs text-gray-400 mt-2 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            ChatGPT Portfolio can make mistakes. This is a portfolio demonstration.
          </motion.p>
        </div>
      </div>
    </div>
  )
}

export default ChatArea