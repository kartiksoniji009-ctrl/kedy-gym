import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, CreditCard, Crown } from 'lucide-react'

const plans = [
  { 
    name: 'Basic', 
    price: '999', 
    features: ['Gym Access', 'Basic Equipment', 'Locker Facility', '1 Group Class'],
    popular: false 
  },
  { 
    name: 'Standard', 
    price: '1,999', 
    features: ['All Equipment', 'Locker Facility', '3 Group Classes', 'Diet Plan'],
    popular: true 
  },
  { 
    name: 'Premium', 
    price: '2,999', 
    features: ['Unlimited Classes', 'Personal Training', 'Diet Plan', 'Premium Support'],
    popular: false 
  },
]

const Pricing = () => {
  const [showModal, setShowModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const handleChoosePlan = (plan) => {
    setSelectedPlan(plan)
    setShowModal(true)
    setPaymentSuccess(false)
  }

  const handlePayment = () => {
    setPaymentSuccess(true)
    setTimeout(() => {
      setShowModal(false)
      alert(`🎉 Payment Successful! Welcome to ${selectedPlan.name} Plan! 🎉`)
    }, 2000)
  }

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">CHOOSE YOUR PLAN</h2>
          <p className="text-gray-600 text-lg">Select the perfect membership that fits your fitness journey</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${
                plan.popular
                  ? 'shadow-2xl border-2 border-[#B7E000] bg-white'
                  : 'shadow-lg border border-gray-200 bg-white'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-[#B7E000] text-black px-4 py-1 rounded-bl-2xl flex items-center gap-1 font-semibold z-10">
                  <Crown className="w-4 h-4" />
                  <span>Most Popular</span>
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">₹{plan.price}</span>
                  <span className="text-gray-500">/month</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center gap-2 text-gray-600"
                    >
                      <Check className="w-5 h-5 text-[#B7E000]" />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(183,224,0,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleChoosePlan(plan)}
                  className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-[#B7E000] text-black'
                      : 'border-2 border-black text-black hover:bg-black hover:text-white'
                  }`}
                >
                  Choose Plan →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Payment Modal */}
        <AnimatePresence>
          {showModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowModal(false)}
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold">{selectedPlan?.name} Plan</h3>
                  <button onClick={() => setShowModal(false)} className="hover:bg-gray-100 p-2 rounded-full transition">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {!paymentSuccess ? (
                  <>
                    <div className="mb-6">
                      <p className="text-gray-600 mb-2">Amount to Pay:</p>
                      <p className="text-3xl font-bold text-[#B7E000]">₹{selectedPlan?.price}/month</p>
                    </div>
                    
                    <div className="bg-gray-100 rounded-xl p-4 mb-6 text-center">
                      <p className="text-sm text-gray-600 mb-2">Scan QR Code to Pay</p>
                      <div className="w-48 h-48 bg-white mx-auto rounded-xl flex items-center justify-center border-2 border-[#B7E000]">
                        <div className="text-center">
                          <CreditCard className="w-16 h-16 text-[#B7E000] mx-auto mb-2" />
                          <p className="text-xs text-gray-500">Demo QR Code</p>
                          <p className="text-xs text-gray-400 mt-1">UPI ID: kedygym@okhdfcbank</p>
                        </div>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(183,224,0,0.5)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handlePayment}
                      className="w-full bg-[#B7E000] py-3 rounded-full font-semibold transition"
                    >
                      Simulate Payment
                    </motion.button>
                  </>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Check className="w-10 h-10 text-green-600" />
                    </motion.div>
                    <h4 className="text-xl font-bold mb-2">Payment Successful!</h4>
                    <p className="text-gray-600 mb-6">Welcome to {selectedPlan?.name} Plan!</p>
                    <p className="text-sm text-gray-500">Your membership card has been sent to your email.</p>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Pricing