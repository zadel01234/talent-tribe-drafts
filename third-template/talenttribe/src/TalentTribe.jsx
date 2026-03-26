import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "Home", href: "https://talenttribe.atcafrica.com/" },
  { label: "About Us", href: "https://talenttribe.atcafrica.com/about", dropdown: [
    { label: "Team", href: "https://talenttribe.atcafrica.com/team" },
    { label: "Initiatives", href: "https://talenttribe.atcafrica.com/initiatives" },
    { label: "Programs", href: "https://talenttribe.atcafrica.com/programs" },
  ]},
  { label: "Community", href: "https://talenttribe.atcafrica.com/community" },
  { label: "Ecosystem", href: "https://talenttribe.atcafrica.com/ecosystem" },
  { label: "Blog", href: "https://talenttribe.atcafrica.com/blog" },
  { label: "Chapters", href: "https://talenttribe.atcafrica.com/chapters" },
];

const PROGRAMS = [
  {
    title: "SheInnovates",
    desc: "A dedicated initiative designed to empower women and bridge the gender gap in the technology sector.",
    icon: "♀",
    color: "from-orange-400 to-amber-500",
    href: "https://talenttribe.atcafrica.com/sheinnovates",
  },
  {
    title: "BuildWithOyo",
    desc: "Our flagship annual program focused on discovering, developing, and nurturing tech talent across Oyo State.",
    icon: "⚡",
    color: "from-amber-500 to-yellow-400",
    href: "https://talenttribe.atcafrica.com/buildwithoyo",
  },
  {
    title: "Technical Series",
    desc: "A dedicated monthly program featuring live, hands-on sessions for practical experience in today's digital economy.",
    icon: "💻",
    color: "from-yellow-500 to-orange-400",
    href: "https://talenttribe.atcafrica.com/technical-series",
  },
];

const STATS = [
  { value: "500+", label: "Community Members" },
  { value: "10+", label: "Chapters Across Oyo" },
  { value: "3", label: "Active Programs" },
  { value: "100+", label: "Events Hosted" },
];

// Diamond SVG pattern as inline background
const DiamondPattern = ({ className = "", dark = false }) => (
  <div
    className={`absolute inset-0 opacity-10 ${className}`}
    style={{
      backgroundImage: dark
        ? `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L55 30 L30 55 L5 30 Z' fill='none' stroke='%23F59E0B' stroke-width='1.5'/%3E%3C/svg%3E")`
        : `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L55 30 L30 55 L5 30 Z' fill='none' stroke='%233D0000' stroke-width='1.5'/%3E%3C/svg%3E")`,
      backgroundSize: "60px 60px",
    }}
  />
);

// Logo SVG
const Logo = ({ white = false }) => (
  <div className="flex items-center gap-2">
    <div className={`w-10 h-10 flex items-center justify-center`}>
      <svg viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M40 5 L75 22 L75 68 L40 85 L5 68 L5 22 Z" stroke={white ? "#fff" : "#3D0000"} strokeWidth="4" fill="none"/>
        <circle cx="40" cy="28" r="5" fill="#F59E0B"/>
        <line x1="20" y1="38" x2="60" y2="60" stroke={white ? "#fff" : "#3D0000"} strokeWidth="4" strokeLinecap="round"/>
        <line x1="60" y1="38" x2="20" y2="60" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round"/>
        <line x1="30" y1="65" x2="50" y2="65" stroke={white ? "#fff" : "#3D0000"} strokeWidth="3" strokeLinecap="round"/>
      </svg>
    </div>
    <div className="flex flex-col leading-tight">
      <span className={`font-black text-lg tracking-widest ${white ? "text-white" : "text-[#3D0000]"}`} style={{fontFamily:"'Space Grotesk',sans-serif"}}>TALENT</span>
      <span className={`font-bold text-sm tracking-[0.3em] ${white ? "text-amber-400" : "text-amber-500"}`} style={{fontFamily:"'Space Grotesk',sans-serif"}}>TRIBE</span>
    </div>
  </div>
);

export default function TalentTribe() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [heroVisible, setHeroVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("animate-in"); }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".scroll-reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-sans bg-white text-gray-900 overflow-x-hidden" style={{fontFamily:"'Montserrat',sans-serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800;900&display=swap');
        :root {
          --maroon: #3D0000;
          --maroon-light: #5C0000;
          --orange: #F59E0B;
          --gold: #FCD34D;
        }
        * { box-sizing: border-box; }
        .hero-text { font-family: 'Space Grotesk', sans-serif; }
        .scroll-reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .scroll-reveal.animate-in { opacity: 1; transform: translateY(0); }
        .scroll-reveal:nth-child(2) { transition-delay: 0.1s; }
        .scroll-reveal:nth-child(3) { transition-delay: 0.2s; }
        .scroll-reveal:nth-child(4) { transition-delay: 0.3s; }
        .gradient-text {
          background: linear-gradient(135deg, #F59E0B 0%, #FCD34D 50%, #F59E0B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card-hover:hover { transform: translateY(-8px); box-shadow: 0 24px 60px rgba(61,0,0,0.2); }
        .btn-primary {
          background: linear-gradient(135deg, #F59E0B, #FCD34D);
          color: #3D0000;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 800;
          letter-spacing: 0.08em;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FCD34D, #F59E0B);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .btn-primary:hover::after { opacity: 1; }
        .btn-primary span { position: relative; z-index: 1; }
        .btn-outline {
          border: 2px solid rgba(255,255,255,0.6);
          color: white;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          letter-spacing: 0.08em;
          transition: all 0.3s ease;
        }
        .btn-outline:hover { background: rgba(255,255,255,0.15); border-color: white; }
        .nav-link {
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600;
          letter-spacing: 0.05em;
          font-size: 0.85rem;
          transition: color 0.2s;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: #F59E0B;
          transition: width 0.3s;
        }
        .nav-link:hover::after { width: 100%; }
        .hero-fade { transition: opacity 0.8s ease, transform 0.8s ease; }
        .hero-fade.visible { opacity: 1; transform: translateY(0); }
        .hero-fade { opacity: 0; transform: translateY(30px); }
        .stat-card {
          background: linear-gradient(135deg, rgba(61,0,0,0.05), rgba(245,158,11,0.1));
          border: 1px solid rgba(245,158,11,0.2);
        }
        .program-card {
          background: white;
          border: 1px solid rgba(61,0,0,0.08);
          border-radius: 16px;
        }
        .section-title { font-family: 'Space Grotesk', sans-serif; }
        .diamond-accent {
          width: 12px; height: 12px;
          background: #F59E0B;
          transform: rotate(45deg);
          display: inline-block;
          margin-right: 8px;
          vertical-align: middle;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(45deg); }
          50% { transform: translateY(-12px) rotate(45deg); }
        }
        .float-diamond { animation: float 4s ease-in-out infinite; }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-title { animation: slideInLeft 0.9s ease forwards 0.2s; opacity: 0; }
        .hero-sub { animation: fadeUp 0.9s ease forwards 0.5s; opacity: 0; }
        .hero-cta { animation: fadeUp 0.9s ease forwards 0.7s; opacity: 0; }
        .marquee-track { animation: marquee 20s linear infinite; }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-lg py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="https://talenttribe.atcafrica.com/" ><Logo white={!scrolled} /></a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <div key={link.label} className="relative group"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a href={link.href} className={`nav-link ${scrolled ? "text-[#3D0000]" : "text-white"}`}>
                  {link.label}
                  {link.dropdown && <span className="ml-1 text-xs">▾</span>}
                </a>
                {link.dropdown && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-2 bg-white shadow-xl rounded-lg overflow-hidden min-w-[160px] border border-amber-100">
                    {link.dropdown.map(d => (
                      <a key={d.label} href={d.href} className="block px-4 py-2.5 text-sm text-[#3D0000] hover:bg-amber-50 font-medium" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
                        {d.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a href="https://talenttribe.atcafrica.com/login" className={`nav-link text-sm px-4 py-2 rounded-lg ${scrolled ? "text-[#3D0000]" : "text-white"}`}>Login</a>
            <a href="https://talenttribe.atcafrica.com/community" className="btn-primary px-5 py-2.5 rounded-lg text-sm">
              <span>Join Community</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button className={`lg:hidden p-2 ${scrolled ? "text-[#3D0000]" : "text-white"}`} onClick={() => setMobileOpen(!mobileOpen)}>
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}></span>
              <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? "opacity-0" : ""}`}></span>
              <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#3D0000] px-6 py-4 flex flex-col gap-3">
            {NAV_LINKS.map(link => (
              <a key={link.label} href={link.href} className="text-white font-semibold py-2 border-b border-white/10" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 mt-2">
              <a href="https://talenttribe.atcafrica.com/login" className="btn-outline px-4 py-2.5 rounded-lg text-sm flex-1 text-center">Login</a>
              <a href="https://talenttribe.atcafrica.com/community" className="btn-primary px-4 py-2.5 rounded-lg text-sm flex-1 text-center"><span>Join</span></a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen bg-[#3D0000] flex items-center overflow-hidden">
        <DiamondPattern dark />
        {/* Floating diamonds */}
        <div className="absolute top-20 right-16 w-8 h-8 bg-amber-400 float-diamond opacity-60" style={{animationDelay:"0s"}}></div>
        <div className="absolute bottom-32 right-1/3 w-5 h-5 bg-amber-300 float-diamond opacity-40" style={{animationDelay:"1.5s"}}></div>
        <div className="absolute top-1/3 left-8 w-6 h-6 bg-amber-500 float-diamond opacity-30" style={{animationDelay:"3s"}}></div>
        {/* Gradient orb */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-10" style={{background:"radial-gradient(circle, #F59E0B, transparent)"}}></div>
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-8" style={{background:"radial-gradient(circle, #FCD34D, transparent)"}}></div>

        <div className="max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
              <span className="text-amber-300 text-sm font-semibold" style={{fontFamily:"'Space Grotesk',sans-serif"}}>LEARN · GROW · CONNECT</span>
            </div>
            <h1 className="hero-title section-title text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-none mb-6">
              Community of<br />
              <span className="gradient-text">Talent</span><br />
              Shaping Oyo
            </h1>
            <p className="hero-sub text-white/70 text-lg leading-relaxed mb-8 max-w-lg" style={{fontFamily:"'Montserrat',sans-serif"}}>
              A platform for Oyo students to connect, create, and cultivate a culture of innovation and growth in the tech ecosystem.
            </p>
            <div className="hero-cta flex flex-wrap gap-4">
              <a href="https://talenttribe.atcafrica.com/community" className="btn-primary px-8 py-4 rounded-xl text-base inline-block">
                <span>Join Community</span>
              </a>
              <a href="https://talenttribe.atcafrica.com/donate" className="btn-outline px-8 py-4 rounded-xl text-base inline-block">
                Donate a Talent
              </a>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Big diamond shape */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 bg-amber-400/10 border border-amber-400/20 rotate-45 rounded-2xl"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-56 h-56 bg-amber-400/15 border border-amber-400/30 rotate-45 rounded-xl" style={{animation:"float 5s ease-in-out infinite"}}></div>
              </div>
              {/* Center logo big */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4">
                    <svg viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                      <path d="M40 5 L75 22 L75 68 L40 85 L5 68 L5 22 Z" stroke="white" strokeWidth="3" fill="rgba(255,255,255,0.05)"/>
                      <circle cx="40" cy="28" r="5" fill="#F59E0B"/>
                      <line x1="20" y1="38" x2="60" y2="60" stroke="white" strokeWidth="3.5" strokeLinecap="round"/>
                      <line x1="60" y1="38" x2="20" y2="60" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round"/>
                      <line x1="30" y1="65" x2="50" y2="65" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <p className="text-amber-400 text-sm font-bold tracking-widest" style={{fontFamily:"'Space Grotesk',sans-serif"}}>TALENT TRIBE</p>
                  <p className="text-white/50 text-xs mt-1">OYO ECOSYSTEM</p>
                </div>
              </div>
              {/* Orbiting stat chips */}
              {STATS.map((s, i) => {
                const angles = [0, 90, 180, 270];
                const angle = (angles[i] * Math.PI) / 180;
                const r = 210;
                const cx = 50 + Math.cos(angle) * 38;
                const cy = 50 + Math.sin(angle) * 38;
                return (
                  <div key={s.label} className="absolute bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2.5 text-center"
                    style={{left:`${cx}%`, top:`${cy}%`, transform:"translate(-50%,-50%)"}}>
                    <div className="text-amber-400 font-black text-lg" style={{fontFamily:"'Space Grotesk',sans-serif"}}>{s.value}</div>
                    <div className="text-white/60 text-xs whitespace-nowrap">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <div key={s.label} className="scroll-reveal stat-card rounded-2xl p-6 text-center">
              <div className="text-4xl font-black text-[#3D0000] section-title">{s.value}</div>
              <div className="text-sm text-gray-500 mt-1 font-semibold">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <DiamondPattern className="opacity-5" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-14 scroll-reveal">
            <span className="diamond-accent"></span>
            <span className="text-amber-500 font-bold text-sm tracking-widest uppercase">Who We Are</span>
            <h2 className="section-title text-4xl lg:text-5xl font-black text-[#3D0000] mt-3">Our Purpose</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Mission */}
            <div className="scroll-reveal bg-[#3D0000] rounded-3xl p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 opacity-10" style={{background:"radial-gradient(circle, #F59E0B, transparent)"}}></div>
              <div className="inline-block bg-amber-400 text-[#3D0000] font-black text-xs tracking-widest px-3 py-1.5 rounded-full mb-5 uppercase">Mission</div>
              <h3 className="section-title text-2xl font-black text-white mb-4">Creating Opportunities for Oyo's Tech Talent</h3>
              <p className="text-white/70 leading-relaxed">
                Talent Tribe is a community for Oyo students to collaborate, innovate, and foster growth and opportunity. We create opportunities for Oyo's tech-savvy individuals to develop essential skills, collaborate with like-minded peers, and launch successful careers in technology.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <div className="w-8 h-0.5 bg-amber-400"></div>
                <span className="text-amber-400 text-sm font-bold tracking-wider">LEARN · GROW · CONNECT</span>
              </div>
            </div>
            {/* Vision */}
            <div className="scroll-reveal bg-white border border-amber-100 rounded-3xl p-10 relative overflow-hidden shadow-sm">
              <div className="absolute bottom-0 right-0 w-40 h-40 opacity-5" style={{background:"radial-gradient(circle, #3D0000, transparent)"}}></div>
              <div className="inline-block bg-[#3D0000] text-white font-black text-xs tracking-widest px-3 py-1.5 rounded-full mb-5 uppercase">Vision</div>
              <h3 className="section-title text-2xl font-black text-[#3D0000] mb-4">Driving Innovation Across the Oyo Ecosystem</h3>
              <p className="text-gray-600 leading-relaxed">
                We envision driving innovation and opportunity for Oyo's students through collaboration and community. We nurture well-rounded individuals with strong academic foundations, creative thinking skills, and a global perspective.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <div className="w-8 h-0.5 bg-[#3D0000]"></div>
                <span className="text-[#3D0000] text-sm font-bold tracking-wider">SHAPING THE FUTURE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14 scroll-reveal">
            <span className="diamond-accent"></span>
            <span className="text-amber-500 font-bold text-sm tracking-widest uppercase">What We Do</span>
            <h2 className="section-title text-4xl lg:text-5xl font-black text-[#3D0000] mt-3">Programs & Events</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {PROGRAMS.map((p, i) => (
              <a key={p.title} href={p.href} className="scroll-reveal program-card card-hover p-8 block group">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center text-2xl mb-6`}>
                  {p.icon}
                </div>
                <h3 className="section-title text-xl font-black text-[#3D0000] mb-3 group-hover:text-amber-600 transition-colors">{p.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{p.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-amber-500 text-sm font-bold group-hover:gap-4 transition-all">
                  <span>Learn more</span>
                  <span>→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="py-20 bg-[#3D0000] relative overflow-hidden">
        <DiamondPattern dark />
        <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at 70% 50%, rgba(245,158,11,0.08), transparent)"}}></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-14 items-center">
          <div className="scroll-reveal">
            <span className="diamond-accent" style={{background:"#F59E0B"}}></span>
            <span className="text-amber-400 font-bold text-sm tracking-widest uppercase">Our Community</span>
            <h2 className="section-title text-4xl lg:text-5xl font-black text-white mt-3 mb-6">
              A Safe Space to<br /><span className="gradient-text">Grow Together</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Our community is a safe enabling environment on Telegram, consisting of diverse people all working together to grow a collaborative system. We have smaller communities called <strong className="text-white">Chapters</strong> across cities in Oyo State.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://talenttribe.atcafrica.com/community" className="btn-primary px-8 py-4 rounded-xl text-sm inline-block">
                <span>Join on Telegram</span>
              </a>
              <a href="https://talenttribe.atcafrica.com/chapters" className="btn-outline px-8 py-4 rounded-xl text-sm inline-block">
                Find a Chapter
              </a>
            </div>
          </div>
          <div className="scroll-reveal grid grid-cols-2 gap-4">
            {["Newbies", "Professionals", "Designers", "Developers", "Students", "Innovators"].map((tag, i) => (
              <div key={tag} className="bg-white/8 border border-white/10 rounded-2xl p-5 flex items-center gap-3 hover:bg-white/12 transition-colors cursor-default">
                <div className="w-3 h-3 bg-amber-400 rotate-45 flex-shrink-0"></div>
                <span className="text-white font-semibold" style={{fontFamily:"'Space Grotesk',sans-serif"}}>{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-20 bg-amber-50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="scroll-reveal">
            <span className="diamond-accent"></span>
            <span className="text-amber-500 font-bold text-sm tracking-widest uppercase">Testimonial</span>
            <blockquote className="section-title text-2xl lg:text-3xl font-black text-[#3D0000] mt-8 mb-6 leading-relaxed">
              "As a member of the Talent Tribe community, I've felt supported and motivated. The environment encourages growth, collaboration, and continuous learning."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-black text-lg" style={{fontFamily:"'Space Grotesk',sans-serif"}}>Z</div>
              <div className="text-left">
                <div className="font-black text-[#3D0000]" style={{fontFamily:"'Space Grotesk',sans-serif"}}>Akinlabi Zainab Ololade</div>
                <div className="text-amber-600 text-sm font-semibold">Community Member</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS MARQUEE */}
      <section className="py-12 bg-white border-y border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
          <span className="text-gray-400 text-sm font-semibold tracking-widest uppercase">Our Partners</span>
        </div>
        <div className="flex overflow-hidden">
          <div className="marquee-track flex gap-12 items-center whitespace-nowrap pr-12">
            {["ATC Africa", "Oyo State Government", "TechHub", "Partner 4", "Partner 5", "ATC Africa", "Oyo State Government", "TechHub", "Partner 4", "Partner 5"].map((p, i) => (
              <div key={i} className="flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-2 h-2 bg-amber-400 rotate-45"></div>
                <span className="font-bold text-gray-500 text-sm">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#3D0000] via-[#5C0000] to-[#3D0000] relative overflow-hidden">
        <DiamondPattern dark />
        <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.12), transparent)"}}></div>
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10 scroll-reveal">
          <h2 className="section-title text-4xl lg:text-6xl font-black text-white mb-6">
            Ready to Join the<br /><span className="gradient-text">Tribe?</span>
          </h2>
          <p className="text-white/60 text-lg mb-10">
            A community for both newbies and professionals in the Oyo ecosystem.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://talenttribe.atcafrica.com/community" className="btn-primary px-10 py-4 rounded-xl text-base inline-block">
              <span>Join Community Now</span>
            </a>
            <a href="https://talenttribe.atcafrica.com/community-project" className="btn-outline px-10 py-4 rounded-xl text-base inline-block">
              Community Project
            </a>
          </div>
          {/* Social icons */}
          <div className="mt-12 flex items-center justify-center gap-6">
            {[
              { name: "Facebook", icon: "f", href: "https://facebook.com/oyotalenttribehq" },
              { name: "Instagram", icon: "ig", href: "https://instagram.com/oyotalenttribehq" },
              { name: "LinkedIn", icon: "in", href: "https://linkedin.com/company/oyotalenttribehq" },
              { name: "Slack", href: "https://slack.com", icon: "sl" },
              { name: "X", icon: "𝕏", href: "https://x.com/oyotalenttribehq" },
            ].map(s => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 hover:bg-amber-400 hover:border-amber-400 transition-all flex items-center justify-center text-white text-xs font-black">
                {s.icon}
              </a>
            ))}
          </div>
          <p className="text-amber-400 mt-3 font-bold tracking-wider text-sm" style={{fontFamily:"'Space Grotesk',sans-serif"}}>@oyotalenttribehq</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2A0000] py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo white />
          <div className="flex gap-6 flex-wrap justify-center">
            {NAV_LINKS.map(link => (
              <a key={link.label} href={link.href} className="text-white/40 hover:text-amber-400 text-xs font-semibold transition-colors" style={{fontFamily:"'Space Grotesk',sans-serif"}}>
                {link.label}
              </a>
            ))}
          </div>
          <p className="text-white/30 text-xs">© 2024 Talent Tribe. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
