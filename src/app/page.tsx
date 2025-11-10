'use client'

import { useState } from 'react'
import SplashScreen from '@/components/SplashScreen'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Products from '@/components/Products'
import Features from '@/components/Features'
import LearnMoreSection from '@/components/LearnMoreSection'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import Cart from '@/components/Cart'
import AuthModal from '@/components/AuthModal'
import CheckoutModal from '@/components/CheckoutModal'
import { useStore } from '@/store/store'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const { showAuthModal, showCart, showCheckout } = useStore()

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <Hero />
        <Products />
        <Features />
        <LearnMoreSection />
        <AboutSection />
        <ContactSection />
      </main>
      
      <Footer />
      
      {showAuthModal && <AuthModal />}
      {showCart && <Cart />}
      <CheckoutModal />
    </div>
  )
}
