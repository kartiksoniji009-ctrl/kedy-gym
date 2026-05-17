import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Programs from './components/Programs'
import About from './components/About'
import Pricing from './components/Pricing'
import Trainers from './components/Trainers'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Programs />
      <About />
      <Pricing />
      <Trainers />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  )
}

export default App