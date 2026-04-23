import React from 'react'
import Header from './component/Header'
import Hero from './component/Hero'
import { Feather } from 'lucide-react'
import Features from './component/Features'
import Analytics from './component/Analytics'
import Footer from './component/Footer'

const LandingPage = () => {
  return (
    <div className='min-h-screen mb-[100vh]'>
      <Header />
      <Hero />
      <Features />
      <Analytics />
      <Footer />
    </div>
  )
}

export default LandingPage
