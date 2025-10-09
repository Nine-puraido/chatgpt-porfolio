import { motion } from 'framer-motion'

interface SidebarProps {
  currentSection: string
  onSectionChange: (section: string) => void
}

const Sidebar = ({ currentSection, onSectionChange }: SidebarProps) => {
  const sections = [
    { id: 'home', title: 'About Kaung Htet Naing', icon: '👤' },
    { id: 'career', title: 'Professional Experience', icon: '💼' },
    { id: 'education', title: 'Education Background', icon: '🎓' },
    { id: 'certificates', title: 'Certifications & Skills', icon: '🏆' },
    { id: 'contact', title: 'Contact Information', icon: '📧' },
  ]

  return (
    <motion.div 
      className="w-[260px] bg-[#171717] flex flex-col h-screen"
      initial={{ x: -260 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="p-3">
        <motion.button 
          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 transition-colors group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div 
            className="w-7 h-7 flex items-center justify-center"
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </motion.div>
          <span className="text-sm text-white">New chat</span>
        </motion.button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="px-3 pb-2">
          <motion.div 
            className="text-xs font-semibold text-gray-400 px-3 py-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Today
          </motion.div>
          {sections.map((section, index) => (
            <motion.button
              key={section.id}
              onClick={() => onSectionChange(section.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-1 transition-all group ${
                currentSection === section.id
                  ? 'bg-white/10'
                  : 'hover:bg-white/5'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.span 
                className="text-base"
                animate={{ rotate: currentSection === section.id ? [0, 10, -10, 0] : 0 }}
                transition={{ duration: 0.5 }}
              >
                {section.icon}
              </motion.span>
              <span className="text-sm text-gray-200 truncate">{section.title}</span>
              {currentSection === section.id && (
                <motion.div
                  className="ml-auto w-2 h-2 bg-white rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
      
      <motion.div 
        className="border-t border-white/10 p-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div 
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          whileHover={{ scale: 1.02 }}
        >
          <motion.div 
            className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-sm font-medium shadow-lg"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            KH
          </motion.div>
          <span className="text-sm text-gray-200">Kaung Htet Naing</span>
          <motion.svg 
            className="w-4 h-4 ml-auto text-gray-400"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            whileHover={{ x: 3 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </motion.svg>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default Sidebar