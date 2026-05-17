import React from 'react'
import { motion } from 'framer-motion'
import { Dumbbell } from 'lucide-react'

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <Dumbbell className="w-20 h-20 text-[#B7E000]" />
      </motion.div>
      <motion.div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-white text-xl font-semibold"
        >
          KEDY GYM
        </motion.p>
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          className="text-gray-400 text-sm mt-2"
        >
          Loading premium experience...
        </motion.p>
      </motion.div>
    </div>
  )
}

export default LoadingScreen