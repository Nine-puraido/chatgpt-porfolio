import { motion } from 'framer-motion'
import { useState } from 'react'

interface ImageDisplayProps {
  src: string
  alt: string
  caption?: string
}

const ImageDisplay = ({ src, alt, caption }: ImageDisplayProps) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <>
      <motion.div
        className="my-4 rounded-lg overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.02 }}
        onClick={() => setIsExpanded(true)}
      >
        <div className="relative bg-gray-800 rounded-lg">
          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-gray-600 border-t-white rounded-full animate-spin" />
            </div>
          )}
          <img
            src={src}
            alt={alt}
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-auto max-h-96 object-contain ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            } transition-opacity duration-300`}
          />
        </div>
        {caption && (
          <p className="text-sm text-gray-400 mt-2 text-center italic">{caption}</p>
        )}
      </motion.div>

      {/* Expanded view */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setIsExpanded(false)}
        >
          <motion.img
            src={src}
            alt={alt}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="max-w-full max-h-full object-contain rounded-lg"
          />
          <button
            className="absolute top-4 right-4 p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
            onClick={() => setIsExpanded(false)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </motion.div>
      )}
    </>
  )
}

export default ImageDisplay