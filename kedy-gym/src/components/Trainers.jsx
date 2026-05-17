import React from 'react'
import { motion } from 'framer-motion'
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react'

const trainers = [
  { 
    name: 'Alex Thompson', 
    specialty: 'Strength Coach', 
    image: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?w=400&h=500&fit=crop',
    social: { fb: '#', ig: '#', twitter: '#' }
  },
  { 
    name: 'Sarah Martinez', 
    specialty: 'Yoga Expert', 
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=400&h=500&fit=crop',
    social: { fb: '#', ig: '#', twitter: '#' }
  },
  { 
    name: 'Michael Carter', 
    specialty: 'Cardio Coach', 
    image: 'https://images.pexels.com/photos/703014/pexels-photo-703014.jpeg?w=400&h=500&fit=crop',
    social: { fb: '#', ig: '#', twitter: '#' }
  },
  { 
    name: 'Emma Wilson', 
    specialty: 'Personal Trainer', 
    image: 'https://images.pexels.com/photos/3823086/pexels-photo-3823086.jpeg?w=400&h=500&fit=crop',
    social: { fb: '#', ig: '#', twitter: '#' }
  },
]

const Trainers = () => {
  const handleTrainerClick = (name) => {
    alert(`💪 Meet ${name}! Book a session today. 💪`)
  }

  return (
    <section id="trainers" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">MEET OUR EXPERTS</h2>
          <p className="text-gray-600 text-lg">World-class trainers dedicated to your success</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              onClick={() => handleTrainerClick(trainer.name)}
              className="group relative rounded-2xl overflow-hidden shadow-lg bg-white cursor-pointer transition-all duration-300 hover:shadow-2xl"
            >
              <div className="relative overflow-hidden h-80">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.a 
                    whileHover={{ scale: 1.1, y: -2 }} 
                    href={trainer.social.fb} 
                    className="bg-white p-2 rounded-full shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Facebook className="w-4 h-4 text-black" />
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.1, y: -2 }} 
                    href={trainer.social.ig} 
                    className="bg-white p-2 rounded-full shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Instagram className="w-4 h-4 text-black" />
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.1, y: -2 }} 
                    href={trainer.social.twitter} 
                    className="bg-white p-2 rounded-full shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Twitter className="w-4 h-4 text-black" />
                  </motion.a>
                </div>
              </div>
              
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold mb-1">{trainer.name}</h3>
                <p className="text-[#B7E000] font-semibold">{trainer.specialty}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trainers