import React from 'react'
import { motion } from 'framer-motion'
import { Facebook, Instagram, Youtube, Twitter, Dumbbell } from 'lucide-react'

const Footer = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => scrollTo('home')}>
              <Dumbbell className="text-[#B7E000] w-8 h-8" />
              <span className="text-2xl font-bold">KEDY<span className="text-[#B7E000]">GYM</span></span>
            </div>
            <p className="text-gray-400 mb-4">Building strong bodies and stronger lives since 2014.</p>
            <div className="flex gap-3">
              <motion.a whileHover={{ scale: 1.1, y: -2 }} href="#" className="text-gray-400 hover:text-[#B7E000] transition">
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, y: -2 }} href="#" className="text-gray-400 hover:text-[#B7E000] transition">
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, y: -2 }} href="#" className="text-gray-400 hover:text-[#B7E000] transition">
                <Twitter className="w-5 h-5" />
              </motion.a>
              <motion.a whileHover={{ scale: 1.1, y: -2 }} href="#" className="text-gray-400 hover:text-[#B7E000] transition">
                <Youtube className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Programs', 'Trainers', 'Pricing', 'Contact'].map((link) => (
                <li key={link}>
                  <button onClick={() => scrollTo(link.toLowerCase())} className="text-gray-400 hover:text-[#B7E000] transition">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-[#B7E000] transition">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#B7E000] transition">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#B7E000] transition">Terms & Conditions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#B7E000] transition">Refund Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe for fitness tips and exclusive offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-lg focus:outline-none text-black"
              />
              <button className="bg-[#B7E000] text-black px-4 py-2 rounded-r-lg font-semibold hover:bg-[#B7E000]/90 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">© 2024 KEDY GYM. All rights reserved. | Designed with 💪 for fitness enthusiasts</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer