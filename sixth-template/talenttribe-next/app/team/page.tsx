'use client'

import { useEffect} from 'react'
import Link from "next/link"
import Image from "next/image"
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react'
import Navbar from '@/app/components/ui/navbar'
import Overlay from '@/app/components/ui/overlay'

export default function WhoWeAre() {
    useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      }, {
        threshold: 0.1
      });
  
      document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        observer.observe(el);
      });
  
      return () => observer.disconnect();
    }, []);

    const teamArray = [
      {name: "Tope James Moses", post:"Co-Founder-ATC Africa", image:"/images/james.png", section:"core"},
      {name: "Hiqmah Oyekola", post:"Community Associate Lead", image:"/images/hiqmah.png", section:"core"},
      {name: "Oladipupo Inioluwa Victor", post:"Community Associate", image:"/images/inioluwa.png", section:"core"},
      {name: "Olutoye Ifeoluwa Folake", post:"Community Associate", image:"/images/ifeoluwa.png", section:"core"},
      {name: "Eniola Adesina ", post:"Community Associate", image:"/images/eniola.png", section:"core"},
      {name: "Adeniran Aanuoluwapo ", post:"Community Associate", image:"/images/aanuoluwapo.png", section:"core"},
      {name: "Davies Richard", post:"Social Media Lead", image:"/images/richard.png", section:"lead"},
      {name: "Moyosore Elizabeth Salako ", post:"Content Team Lead", image:"/images/elizabeth.png", section:"lead"},
      {name: "Frederick Atigogo", post:"Developers Lead", image:"/images/frederick.png", section:"lead"},
    ]
    const coreTeam = teamArray.filter(team => team.section == "core")
    const leadTeam = teamArray.filter(team => team.section == "lead")
  
  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Hero Section */}
      <div className="relative h-[80vh] overflow-hidden">
      
        <div className="absolute inset-0 bg-[url('/images/teambg.png')] bg-cover bg-center"
          aria-hidden="true"></div>
          <Overlay />
        {/* Hero Content */}
        <div className='px-2 my-28 flex justify-center items-center h-80 text-center'>
          <div>
            <div className="relative">
              <h1 className="text-white text-5xl font-bold font-balooThambi animate-on-scroll slide-in-from-left duration-700">
                The Team
              </h1> <br />
            </div>
            <div className="relative">
              <h4 className="text-white font-bold font-balooThambi animate-on-scroll slide-in-from-left duration-700">
                The brains behind the awsomeness
              </h4>
            </div>
          </div>
        </div>
      </div>

      <main className="container px-14  my-5">
        <h1 className="text-4xl py-10 font-bold font-balooThambi animate-on-scroll slide-in-from-left duration-700">
          The Core
        </h1>

        <div className='grid lg:grid-cols-3 sm:grid-cols-2 lg:gap-x-28 sm:gap-x-10'>

          {coreTeam.map((person, i)=>(
          <div className='my-4 md:text-lg' key={i}>
           <div className='w-5/6 mx-auto'>
           <div style={{"overflow": "hidden", "boxShadow":"6px 6px 0 red"}} className='w-6/6 h-52 md:h-72'>
           <img src={person.image} alt="" className='w-6/6' />
           </div>
            <p className='pt-1'>{person.name}</p>
            <p className='font-bold'>{person.post}</p>
           </div>
          </div>
          ))}

        </div>

        <h1 className="text-4xl text-[#881337] py-10 font-bold font-balooThambi animate-on-scroll slide-in-from-left duration-700">
          Team Lead
        </h1>
       <div className='grid lg:grid-cols-3 sm:grid-cols-2 lg:gap-x-28 sm:gap-x-10'>
         
       {leadTeam.map((person, i)=>(
         <div className='my-4 md:text-lg' key={i}>
         <div className='w-5/6 mx-auto'>
         <div style={{"overflow": "hidden", "boxShadow":"6px 6px 0 red"}} className='w-6/6 h-52 md:h-72'>
         <img src={person.image} alt="" className='w-6/6'  />
         </div>
          <p className='pt-1'>{person.name}</p>
          <p className='font-bold'>{person.post}</p>
         </div>
        </div>
          ))}
          
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-red-900 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/">
                <Image src="/images/Talent Tibe Official white logo 1.png" alt="logo" width={80} height={80} />
              </Link>
            </div>
            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/who-we-are">About us</Link></li>
                <li><Link href="/team">Team</Link></li>
                <li><Link href="/community">Community</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/donate">Donate</Link></li>
                <li><Link href="/institution">Institution</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <Link href="#" className="hover:text-white/80 transition-colors">
                  <Facebook className="h-6 w-6" />
                </Link>
                <Link href="#" className="hover:text-white/80 transition-colors">
                  <Twitter className="h-6 w-6" />
                </Link>
                <Link href="#" className="hover:text-white/80 transition-colors">
                  <Instagram className="h-6 w-6" />
                </Link>
                <Link href="#" className="hover:text-white/80 transition-colors">
                  <Youtube className="h-6 w-6" />
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center">
            <p>&copy; Copyright 2024. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

