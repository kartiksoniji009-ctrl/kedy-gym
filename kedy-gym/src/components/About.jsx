import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Users, Utensils, Dumbbell, Heart } from 'lucide-react'

const About = () => {
  const features = [
    { icon: Users, text: 'Certified & Experienced Trainers' },
    { icon: Utensils, text: 'Personalized Nutrition Plans' },
    { icon: Dumbbell, text: 'Modern Equipment' },
    { icon: Heart, text: 'Supportive Community' },
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/260447/pexels-photo-260447.jpeg?w=800&h=600&fit=crop"
                className="w-full h-[500px] object-cover"
                alt="Gym interior"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
            </div>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-5 -right-5 w-32 h-32 bg-[#B7E000]/20 rounded-full blur-2xl"
            ></motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1 rounded-full bg-[#B7E000]/10 text-[#B7E000] font-semibold text-sm mb-4"
            >
              ABOUT KEDY GYM
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">BUILDING STRONG BODIES AND STRONGER LIVES</h2>
            
            <p className="text-gray-600 text-lg mb-6">
              At Kedy Gym, we believe fitness is more than just a workout – it's a lifestyle. 
              Our certified trainers, modern equipment and personalized programs are here to help 
              you become the best version of yourself.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-[#B7E000] flex-shrink-0" />
                  <span className="text-dark font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(183,224,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#B7E000] px-8 py-3 rounded-full font-semibold transition"
            >
              Know More →
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About