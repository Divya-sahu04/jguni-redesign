import Navbar from '@/app/components/Navbar'
import Hero from '@/app/components/Hero'
import Features from '@/app/components/Features'
import Programs from '@/app/components/Programs'
import Stats from '@/app/components/Stats'
import Testimonials from '@/app/components/Testimonials'
import CTA from '@/app/components/CTA'
import Footer from '@/app/components/Footer'

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Programs />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}