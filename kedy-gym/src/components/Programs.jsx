import React from 'react'
import { motion } from 'framer-motion'
import { Dumbbell, Heart, Activity, Sparkles, Users, UserPlus } from 'lucide-react'

const programs = [
  { id: 1, title: 'Strength Training', description: 'Build muscle and get stronger with our strength programs.', icon: Dumbbell, image: 'https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?w=600&h=400&fit=crop' },
  { id: 2, title: 'Cardio Fitness', description: 'Improve endurance, burn fat and boost your stamina.', icon: Heart, image: 'https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg?w=600&h=400&fit=crop' },
  { id: 3, title: 'Functional Training', description: 'Train for real-life movements and everyday strength.', icon: Activity, image: 'https://images.pexels.com/photos/3757946/pexels-photo-3757946.jpeg?w=600&h=400&fit=crop' },
  { id: 4, title: 'Yoga & Flexibility', description: 'Improve flexibility, reduce stress and enhance well-being.', icon: Sparkles, image: 'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?w=600&h=400&fit=crop' },
  { id: 5, title: 'Group Classes', description: 'Fun, energetic and effective workouts together.', icon: Users, image: 'https://images.pexels.com/photos/260447/pexels-photo-260447.jpeg?w=600&h=400&fit=crop' },
  { id: 6, title: 'Personal Training', description: 'One-on-one coaching for personalized results.', icon: UserPlus, image: 'https://images.pexels.com/photos/260447/pexels-photo-260447.jpeg?w=600&h=400&fit=crop' },
]

const Programs = () => {
  const handleProgramClick = (title) => {
    alert(`✨ Learn more about ${title}! Contact us for details. ✨`)
  }

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">TRAIN HARD, STAY STRONG</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Discover our comprehensive fitness programs designed for all levels</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={() => handleProgramClick(program.title)}
              className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-2 hover:border-[#B7E000]"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <program.icon className="w-10 h-10 text-[#B7E000] mb-2 animate-float" />
                  <h3 className="text-2xl font-bold text-white mb-2">{program.title}</h3>
                  <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {program.description}
                  </p>
                  <motion.button 
                    whileHover={{ x: 5 }} 
                    className="mt-4 text-[#B7E000] font-semibold opacity-0 group-hover:opacity-100 transition"
                  >
                    Learn More →
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs