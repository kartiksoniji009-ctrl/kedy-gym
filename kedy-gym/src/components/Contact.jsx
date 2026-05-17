import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('✨ Thank you for contacting us! We will get back to you soon. ✨')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">GET IN TOUCH</h2>
          <p className="text-gray-600 text-lg">Start your fitness journey today</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-[#B7E000]/20 rounded-full flex items-center justify-center group-hover:bg-[#B7E000] transition">
                  <Phone className="w-6 h-6 text-[#B7E000] group-hover:text-black transition" />
                </div>
                <div>
                  <p className="font-semibold">Call Us</p>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-[#B7E000]/20 rounded-full flex items-center justify-center group-hover:bg-[#B7E000] transition">
                  <Mail className="w-6 h-6 text-[#B7E000] group-hover:text-black transition" />
                </div>
                <div>
                  <p className="font-semibold">Email Us</p>
                  <p className="text-gray-600">info@kedygym.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-[#B7E000]/20 rounded-full flex items-center justify-center group-hover:bg-[#B7E000] transition">
                  <MapPin className="w-6 h-6 text-[#B7E000] group-hover:text-black transition" />
                </div>
                <div>
                  <p className="font-semibold">Visit Us</p>
                  <p className="text-gray-600">123, Fitness Street, Your City, India</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-[#B7E000]/20 rounded-full flex items-center justify-center group-hover:bg-[#B7E000] transition">
                  <Clock className="w-6 h-6 text-[#B7E000] group-hover:text-black transition" />
                </div>
                <div>
                  <p className="font-semibold">Opening Hours</p>
                  <p className="text-gray-600">24/7 - Open All Hours</p>
                </div>
              </div>
            </div>
            
            <motion.a
              href="https://wa.me/919876543210"
              target="_blank"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(37,211,102,0.3)' }}
              className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-full font-semibold transition"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-3xl p-8 space-y-4">
              <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
              
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#B7E000] transition"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#B7E000] transition"
                required
              />
              <textarea
                placeholder="Your Message"
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#B7E000] transition resize-none"
                required
              ></textarea>
              
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(183,224,0,0.3)' }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#B7E000] py-3 rounded-full font-semibold flex items-center justify-center gap-2 transition"
              >
                Send Message <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-3xl overflow-hidden shadow-xl"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.305935303!2d-74.2598661379985!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1645567890123!5m2!1sen!2s"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Gym Location"
          ></iframe>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact