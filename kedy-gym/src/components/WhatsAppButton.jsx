import React from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/919876543210"
      target="_blank"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(37,211,102,0.5)' }}
      className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg hover:shadow-xl transition z-40 group"
    >
      <MessageCircle className="w-6 h-6 text-white group-hover:rotate-12 transition" />
    </motion.a>
  )
}

export default WhatsAppButton