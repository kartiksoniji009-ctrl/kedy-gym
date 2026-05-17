import React, { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Award, Clock, Shield, Calendar } from 'lucide-react'

const StatCard = ({ icon: Icon, value, label, delay }) => {
  const [count, setCount] = useState(0)
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })
  const targetValue = parseInt(value)

  useEffect(() => {
    if (isInView) {
      let start = 0
      const duration = 2000
      const increment = targetValue / (duration / 16)
      const timer = setInterval(() => {
        start += increment
        if (start >= targetValue) {
          setCount(targetValue)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 16)
      return () => clearInterval(timer)
    }
  }, [isInView, targetValue])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20 hover:border-[#B7E000] transition-all duration-300"
    >
      <Icon className="w-10 h-10 text-[#B7E000] mx-auto mb-3" />
      <div className="text-3xl font-bold text-white">{count}{value.includes('+') ? '+' : value.includes('%') ? '%' : ''}</div>
      <p className="text-gray-300 text-sm mt-1">{label}</p>
    </motion.div>
  )
}

const Stats = () => {
  const stats = [
    { icon: Users, value: '500+', label: 'Happy Members' },
    { icon: Award, value: '20+', label: 'Expert Trainers' },
    { icon: Calendar, value: '10+', label: 'Years Experience' },
    { icon: Clock, value: '24/7', label: 'Open Hours' },
    { icon: Shield, value: '100%', label: 'Safe & Hygienic' },
  ]

  return (
    <section className="py-16 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats