import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import SignatureDishes from './components/SignatureDishes'
import WhyLoveUs from './components/WhyLoveUs'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import ReservationCTA from './components/ReservationCTA'
import Footer from './components/Footer'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-gold origin-left"
      style={{ scaleX: scaleY }}
    />
  )
}

function SmoothScrollWrapper({ children }) {
  useEffect(() => {
    const handleWheel = (e) => {}
    window.addEventListener('wheel', handleWheel, { passive: true })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [])

  return <>{children}</>
}

export default function App() {
  return (
    <SmoothScrollWrapper>
      <Navbar />
      <ScrollProgress />
      <main className="relative">
        <Hero />
        <Experience />
        <SignatureDishes />
        <WhyLoveUs />
        <Gallery />
        <Testimonials />
        <Location />
        <ReservationCTA />
        <Footer />
      </main>
    </SmoothScrollWrapper>
  )
}
