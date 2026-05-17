import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.pageYOffset > 300)
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(183,224,0,0.5)' }}
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 bg-[#B7E000] p-4 rounded-full shadow-lg hover:shadow-xl transition z-40 group"
        >
          <ArrowUp className="w-6 h-6 text-black group-hover:-translate-y-1 transition" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop