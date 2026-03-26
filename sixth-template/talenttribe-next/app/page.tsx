import Navbar from '@/app/components/ui/navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Partners from '@/components/Partners'
import Programs from '@/components/Programs'
import Community from '@/components/Community'
import Chapters from '@/components/Chapters'
import Gallery from '@/components/Gallery'
import CTA from '@/components/CTA'
import Footer from '@/app/components/ui/footer'
import ScrollReveal from '@/components/ScrollReveal'

export default function HomePage() {
  return (
    <div className="page-home">
      <ScrollReveal />
      <Navbar />
      <div className="pt-16">
        <Hero />
      </div>
      <About />
      <Partners />
      <Programs />
      <Community />
      <Chapters />
      <Gallery />
      <CTA />
      <Footer />
    </div>
  )
}
