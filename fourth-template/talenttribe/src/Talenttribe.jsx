import { useState, useEffect, useRef } from "react";

/* Brand tokens from Graphic Designer's Guide:
   Colors: Maroon #3D0000 | Amber #F5A000 | Yellow #FFD700
   Fonts:  Space Grotesk (headers) | Montserrat (body)
   Pattern: African diamond/chevron geometric */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=Montserrat:wght@300;400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --maroon:#3D0000;--maroon-mid:#5C0A0A;--maroon-light:#7A1010;
  --amber:#F5A000;--amber-dark:#C87D00;--yellow:#FFD700;
  --cream:#FFF8EE;--white:#FFFFFF;--ink:#1A0000;
}
html{scroll-behavior:smooth;}
body{font-family:'Montserrat',sans-serif;background:var(--cream);color:var(--ink);overflow-x:hidden;cursor:none;}
.cur{position:fixed;width:11px;height:11px;background:var(--amber);border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:transform .1s;}
.cur-ring{position:fixed;width:36px;height:36px;border:2px solid rgba(245,160,0,.4);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:transform .3s ease;}
.pat-dark{background-color:var(--amber);background-image:linear-gradient(45deg,var(--maroon) 25%,transparent 25%),linear-gradient(-45deg,var(--maroon) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,var(--maroon) 75%),linear-gradient(-45deg,transparent 75%,var(--maroon) 75%);background-size:24px 24px;background-position:0 0,0 12px,12px -12px,-12px 0;}
.pat-light{background-color:var(--cream);background-image:linear-gradient(45deg,rgba(245,160,0,.14) 25%,transparent 25%),linear-gradient(-45deg,rgba(245,160,0,.14) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,rgba(245,160,0,.14) 75%),linear-gradient(-45deg,transparent 75%,rgba(245,160,0,.14) 75%);background-size:20px 20px;background-position:0 0,0 10px,10px -10px,-10px 0;}
@keyframes fadeUp{from{opacity:0;transform:translateY(38px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes slideW{from{transform:scaleX(0);}to{transform:scaleX(1);}}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}
@keyframes marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}}
@keyframes spinSlow{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
@keyframes pulseRing{0%{transform:translate(-50%,-50%) scale(1);opacity:.5;}100%{transform:translate(-50%,-50%) scale(2.2);opacity:0;}}
.nav-link{color:rgba(255,255,255,.82);text-decoration:none;font-family:'Space Grotesk',sans-serif;font-size:.82rem;font-weight:600;letter-spacing:.07em;text-transform:uppercase;position:relative;transition:color .2s;}
.nav-link::after{content:'';position:absolute;bottom:-4px;left:0;right:0;height:2px;background:var(--amber);transform:scaleX(0);transform-origin:left;transition:transform .3s;}
.nav-link:hover{color:var(--amber);}
.nav-link:hover::after{transform:scaleX(1);}
.btn-amber{background:var(--amber);color:var(--maroon);border:none;padding:.8rem 1.9rem;font-family:'Space Grotesk',sans-serif;font-size:.85rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;position:relative;overflow:hidden;transition:transform .2s,box-shadow .2s;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));}
.btn-amber::before{content:'';position:absolute;inset:0;background:var(--yellow);transform:translateX(-100%);transition:transform .35s;}
.btn-amber:hover{transform:translateY(-3px);box-shadow:0 10px 32px rgba(245,160,0,.45);}
.btn-amber:hover::before{transform:translateX(0);}
.btn-amber span{position:relative;z-index:1;}
.btn-outline{background:transparent;color:var(--white);border:2px solid rgba(255,255,255,.4);padding:.78rem 1.9rem;font-family:'Space Grotesk',sans-serif;font-size:.85rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:all .25s;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));}
.btn-outline:hover{border-color:var(--amber);color:var(--amber);}
.btn-maroon{background:var(--maroon);color:var(--white);border:none;padding:.8rem 1.9rem;font-family:'Space Grotesk',sans-serif;font-size:.85rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:transform .2s,box-shadow .2s;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px));}
.btn-maroon:hover{transform:translateY(-3px);box-shadow:0 10px 32px rgba(61,0,0,.35);}
.s-label{display:inline-flex;align-items:center;gap:.65rem;font-family:'Space Grotesk',sans-serif;font-size:.7rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--amber-dark);}
.s-label::before{content:'';width:28px;height:2px;background:var(--amber);display:block;flex-shrink:0;}
.prog-card{background:var(--white);border:1px solid rgba(61,0,0,.1);padding:2.25rem;position:relative;overflow:hidden;transition:transform .3s,box-shadow .3s,border-color .3s;}
.prog-card::before{content:'';position:absolute;top:0;left:0;width:4px;height:100%;background:var(--amber);transform:scaleY(0);transform-origin:top;transition:transform .35s;}
.prog-card:hover{transform:translateY(-6px);box-shadow:0 18px 50px rgba(61,0,0,.12);border-color:rgba(245,160,0,.4);}
.prog-card:hover::before{transform:scaleY(1);}
.test-card{background:var(--white);border:1px solid rgba(61,0,0,.08);padding:2.25rem;position:relative;transition:transform .3s,box-shadow .3s;}
.test-card::before{content:'"';position:absolute;top:.5rem;right:1.25rem;font-family:'Space Grotesk',sans-serif;font-size:5.5rem;color:rgba(245,160,0,.15);line-height:1;pointer-events:none;}
.test-card:hover{transform:translateY(-4px);box-shadow:0 16px 44px rgba(61,0,0,.1);}
.chapter-chip{background:rgba(245,160,0,.1);border:1px solid rgba(245,160,0,.32);color:var(--maroon);padding:.4rem 1.1rem;font-family:'Space Grotesk',sans-serif;font-size:.78rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);transition:all .25s;cursor:pointer;}
.chapter-chip:hover{background:var(--amber);color:var(--maroon);}
.gal-cell{overflow:hidden;position:relative;cursor:pointer;transition:transform .3s;}
.gal-cell:hover{transform:scale(1.02);}
.gal-cell::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(61,0,0,.75) 0%,transparent 55%);opacity:0;transition:opacity .3s;}
.gal-cell:hover::after{opacity:1;}
.marq-track{display:flex;gap:3rem;align-items:center;animation:marquee 22s linear infinite;white-space:nowrap;}
.f-link{color:rgba(255,255,255,.5);text-decoration:none;font-size:.86rem;transition:color .2s;}
.f-link:hover{color:var(--amber);}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:var(--cream);}
::-webkit-scrollbar-thumb{background:var(--amber);}
input,textarea{background:var(--cream);border:1.5px solid rgba(61,0,0,.18);color:var(--ink);padding:.85rem 1.1rem;font-family:'Montserrat',sans-serif;font-size:.88rem;width:100%;outline:none;transition:border-color .2s;}
input:focus,textarea:focus{border-color:var(--amber);}
input::placeholder,textarea::placeholder{color:rgba(61,0,0,.32);}
`;

const NAV = [
    {
        label: "About us", href: "https://talenttribe.atcafrica.com/about",
        children: [
            { label: "Team", href: "https://talenttribe.atcafrica.com/team" },
            { label: "Initiatives", href: "https://talenttribe.atcafrica.com/initiatives" },
            { label: "Programs", href: "https://talenttribe.atcafrica.com/programs" },
        ]
    },
    { label: "Community", href: "https://talenttribe.atcafrica.com/community" },
    { label: "Ecosystem", href: "https://talenttribe.atcafrica.com/ecosystem" },
    { label: "Blog", href: "https://talenttribe.atcafrica.com/blog" },
    { label: "Chapters", href: "https://talenttribe.atcafrica.com/chapters" },
];
const PROGRAMS = [
    {
        emoji: "👩‍💻", title: "SheInnovates", tag: "WOMEN IN TECH", color: "#C87D00",
        desc: "A dedicated initiative designed to empower women and bridge the gender gap in the technology sector. Mentorship, workshops, and career development tailored for women builders."
    },
    {
        emoji: "🚀", title: "BuildWithOyo", tag: "FLAGSHIP ANNUAL", color: "#3D0000",
        desc: "Our flagship annual program focused on discovering, developing, and nurturing tech talent across Oyo State. Hackathons, bootcamps, and showcase demo days."
    },
    {
        emoji: "⚡", title: "Technical Series", tag: "MONTHLY PROGRAM", color: "#7A1010",
        desc: "A dedicated monthly program featuring live, hands-on sessions providing Oyo State's tech talent with the practical experience needed to build, innovate, and grow."
    },
];
const CHAPTERS = ["Ibadan North", "Ibadan South", "Ogbomoso", "Oyo Township", "Iseyin", "Saki", "Eruwa", "Lanlate", "Igbo-Ora", "Otu", "Fiditi", "Atiba", "Ibarapa", "Ona-Ara", "Oluyole", "Egbeda", "Lagelu", "Akinyele"];
const PARTNERS = ["Enforca", "Mind AI", "Tranarc", "ATC Africa", "Blockchain Hub", "TechPoint", "Ventures Platform"];
const STATS = [{ v: "2,400+", l: "Community Members" }, { v: "18+", l: "Active Chapters" }, { v: "120+", l: "Events Hosted" }, { v: "3", l: "Active Programs" }];

/* Logo SVG */
function Logo({ size = 38, white = false }) {
    const m = white ? "#FFFFFF" : "#3D0000", a = white ? "#FFD700" : "#F5A000";
    return (
        <svg width={size} height={size * 1.1} viewBox="0 0 100 110" fill="none">
            <path d="M50 5 L88 22 L88 65 Q88 94 50 106 Q12 94 12 65 L12 22 Z" fill="none" stroke={m} strokeWidth="5" />
            <circle cx="50" cy="35" r="8" fill={a} />
            <line x1="33" y1="74" x2="67" y2="50" stroke={m} strokeWidth="5" strokeLinecap="round" />
            <line x1="67" y1="74" x2="33" y2="50" stroke={m} strokeWidth="5" strokeLinecap="round" />
            <line x1="50" y1="82" x2="50" y2="58" stroke={a} strokeWidth="4" strokeLinecap="round" />
        </svg>
    );
}

/* Cursor */
function Cursor() {
    const d = useRef(null), r = useRef(null);
    useEffect(() => {
        const fn = (e) => {
            if (d.current) { d.current.style.left = e.clientX + "px"; d.current.style.top = e.clientY + "px"; }
            if (r.current) { r.current.style.left = e.clientX + "px"; r.current.style.top = e.clientY + "px"; }
        };
        window.addEventListener("mousemove", fn);
        return () => window.removeEventListener("mousemove", fn);
    }, []);
    return (<><div ref={d} className="cur" /><div ref={r} className="cur-ring" /></>);
}

/* Navbar */
function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [drop, setDrop] = useState(null);
    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);
    return (
        <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: scrolled ? "rgba(61,0,0,.97)" : "var(--maroon)", backdropFilter: scrolled ? "blur(14px)" : "none", borderBottom: "1px solid rgba(245,160,0,.15)", padding: "0 2.5rem", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between", transition: "all .4s" }}>
            <a href="https://talenttribe.atcafrica.com" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
                <Logo size={32} white />
                <div>
                    <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "1rem", letterSpacing: ".1em", color: "#fff", lineHeight: 1 }}>TALENT</div>
                    <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: ".58rem", letterSpacing: ".3em", color: "var(--amber)", lineHeight: 1 }}>TRIBE</div>
                </div>
            </a>
            <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
                {NAV.map(n => n.children ? (
                    <div key={n.label} style={{ position: "relative" }} onMouseEnter={() => setDrop(n.label)} onMouseLeave={() => setDrop(null)}>
                        <a href={n.href} className="nav-link" style={{ display: "flex", alignItems: "center", gap: ".3rem" }}>{n.label} <span style={{ fontSize: ".6rem", opacity: .7 }}>▾</span></a>
                        {drop === n.label && (
                            <div style={{ position: "absolute", top: "calc(100% + 14px)", left: 0, background: "var(--maroon)", border: "1px solid rgba(245,160,0,.22)", minWidth: 170, zIndex: 99, boxShadow: "0 12px 36px rgba(0,0,0,.4)" }}>
                                {n.children.map(c => (
                                    <a key={c.label} href={c.href} style={{ display: "block", padding: ".7rem 1.2rem", color: "rgba(255,255,255,.75)", fontFamily: "'Space Grotesk',sans-serif", fontSize: ".78rem", fontWeight: 600, letterSpacing: ".06em", textDecoration: "none", textTransform: "uppercase", transition: "all .2s", borderBottom: "1px solid rgba(255,255,255,.05)" }}
                                        onMouseEnter={e => { e.target.style.color = "var(--amber)"; e.target.style.paddingLeft = "1.6rem"; }}
                                        onMouseLeave={e => { e.target.style.color = "rgba(255,255,255,.75)"; e.target.style.paddingLeft = "1.2rem"; }}
                                    >{c.label}</a>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    <a key={n.label} href={n.href} className="nav-link">{n.label}</a>
                ))}
            </div>
            <div style={{ display: "flex", gap: ".8rem", alignItems: "center" }}>
                <a href="https://talenttribe.atcafrica.com/login" className="nav-link" style={{ fontSize: ".8rem" }}>Login</a>
                <a href="https://talenttribe.atcafrica.com/register" style={{ textDecoration: "none" }}>
                    <button className="btn-amber" style={{ padding: ".5rem 1.3rem", fontSize: ".78rem" }}><span>Join Community</span></button>
                </a>
            </div>
        </nav>
    );
}

/* Hero */
function Hero() {
    const slides = ["Community of Talent Shaping the Oyo Ecosystem", "Learn · Grow · Connect with Builders Like You", "Where Oyo's Tech Future is Built — Together"];
    const [slide, setSlide] = useState(0);
    useEffect(() => { const t = setInterval(() => setSlide(s => (s + 1) % slides.length), 4200); return () => clearInterval(t); }, []);
    return (
        <section style={{ minHeight: "100vh", background: "linear-gradient(158deg,var(--maroon) 0%,#5C0A0A 50%,#3D0000 100%)", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 68 }}>
            {/* Pattern overlay */}
            <div style={{ position: "absolute", inset: 0, opacity: .055, backgroundImage: "linear-gradient(45deg,#F5A000 25%,transparent 25%),linear-gradient(-45deg,#F5A000 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#F5A000 75%),linear-gradient(-45deg,transparent 75%,#F5A000 75%)", backgroundSize: "30px 30px", backgroundPosition: "0 0,0 15px,15px -15px,-15px 0", pointerEvents: "none" }} />
            {/* Glow */}
            <div style={{ position: "absolute", right: "4%", top: "15%", width: 520, height: 520, background: "radial-gradient(circle,rgba(245,160,0,.16) 0%,transparent 70%)", borderRadius: "50%", animation: "float 9s ease-in-out infinite", pointerEvents: "none" }} />
            {[1, 2, 3].map(i => <div key={i} style={{ position: "absolute", right: "calc(4% + 260px)", top: "calc(15% + 260px)", width: 260, height: 260, border: "1px solid rgba(245,160,0,.1)", borderRadius: "50%", transform: "translate(50%,-50%)", animation: `pulseRing 4s ease-out ${i * 1.35}s infinite`, pointerEvents: "none" }} />)}
            <div style={{ position: "absolute", right: "2%", bottom: "12%", width: 130, height: 130, border: "1px solid rgba(245,160,0,.18)", borderRadius: "50%", animation: "spinSlow 22s linear infinite", opacity: .55, pointerEvents: "none" }}>
                {[0, 90, 180, 270].map(d => <div key={d} style={{ position: "absolute", top: "50%", left: "50%", width: 7, height: 7, background: "var(--amber)", borderRadius: "50%", transform: `rotate(${d}deg) translateX(65px) translate(-50%,-50%)` }} />)}
            </div>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2.5rem", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
                <div>
                    {/* Badge */}
                    <div style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", background: "rgba(245,160,0,.14)", border: "1px solid rgba(245,160,0,.32)", padding: ".3rem 1rem", marginBottom: "1.5rem", animation: "fadeUp .6s ease both" }}>
                        <div style={{ width: 6, height: 6, background: "var(--amber)", borderRadius: "50%" }} />
                        <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--amber)" }}>LEARN · GROW · CONNECT</span>
                    </div>
                    {/* Slide headline */}
                    <div style={{ minHeight: "clamp(9rem,16vw,11rem)", marginBottom: "1.25rem", animation: "fadeUp .7s ease .1s both" }}>
                        {slides.map((s, i) => (
                            <h1 key={i} style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.6rem,5vw,4.2rem)", fontWeight: 800, lineHeight: 1.06, color: "white", display: i === slide ? "block" : "none", animation: i === slide ? "fadeUp .5s ease" : "none" }}>{s}</h1>
                        ))}
                    </div>
                    {/* Slide dots */}
                    <div style={{ display: "flex", gap: ".5rem", marginBottom: "1.6rem", animation: "fadeUp .7s ease .2s both" }}>
                        {slides.map((_, i) => <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 26 : 8, height: 8, borderRadius: 4, background: i === slide ? "var(--amber)" : "rgba(255,255,255,.28)", border: "none", cursor: "pointer", transition: "all .3s" }} />)}
                    </div>
                    <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: ".98rem", lineHeight: 1.82, color: "rgba(255,255,255,.62)", maxWidth: 480, marginBottom: "2.25rem", animation: "fadeUp .7s ease .3s both" }}>
                        A community for both newbies and professionals in the Oyo ecosystem. Collaborate, innovate, and foster growth and opportunity with builders across Oyo State.
                    </p>
                    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "fadeUp .7s ease .4s both" }}>
                        <a href="https://talenttribe.atcafrica.com/register" style={{ textDecoration: "none" }}><button className="btn-amber"><span>Join Community ➤</span></button></a>
                        <a href="https://talenttribe.atcafrica.com/login" style={{ textDecoration: "none" }}><button className="btn-outline">Login</button></a>
                        <a href="https://talenttribe.atcafrica.com/donate" style={{ textDecoration: "none" }}><button className="btn-outline">Donate a Talent</button></a>
                    </div>
                </div>
                {/* Right panel */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", animation: "fadeUp .8s ease .5s both" }}>
                    <div style={{ background: "rgba(255,255,255,.07)", backdropFilter: "blur(12px)", border: "1px solid rgba(245,160,0,.22)", padding: "2rem", position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 60, background: "var(--amber)", clipPath: "polygon(100% 0,0 0,100% 100%)" }} />
                        <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: ".68rem", fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--amber)", marginBottom: "1rem" }}>📍 Ibadan, Oyo State</div>
                        <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2.4rem", fontWeight: 800, color: "white", lineHeight: 1 }}>2,400+</div>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: ".88rem", color: "rgba(255,255,255,.55)", marginTop: ".3rem", marginBottom: "1.4rem" }}>Community members across 18 chapters</div>
                        <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                            {["Developer", "Designer", "Community Manager", "Entrepreneur"].map(r => (
                                <span key={r} style={{ background: "rgba(245,160,0,.16)", border: "1px solid rgba(245,160,0,.28)", color: "var(--amber)", padding: ".26rem .72rem", fontFamily: "'Space Grotesk',sans-serif", fontSize: ".65rem", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>{r}</span>
                            ))}
                        </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        {[{ v: "120+", l: "Events Hosted" }, { v: "3", l: "Active Programs" }, { v: "2020", l: "Founded" }, { v: "95%", l: "Satisfaction" }].map(s => (
                            <div key={s.l} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(245,160,0,.13)", padding: "1.2rem", animation: "float 8s ease-in-out infinite" }}>
                                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.65rem", fontWeight: 800, color: "var(--amber)", lineHeight: 1 }}>{s.v}</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: ".72rem", color: "rgba(255,255,255,.48)", marginTop: ".22rem" }}>{s.l}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 7 }} className="pat-dark" />
        </section>
    );
}

/* Partners marquee */
function Partners() {
    const all = [...PARTNERS, ...PARTNERS, ...PARTNERS];
    return (
        <section style={{ background: "var(--maroon)", padding: "1.4rem 0", overflow: "hidden", borderBottom: "4px solid var(--amber)" }}>
            <div style={{ overflow: "hidden" }}>
                <div className="marq-track">
                    {all.map((p, i) => (
                        <span key={i} style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: ".8rem", letterSpacing: ".16em", textTransform: "uppercase", color: "rgba(255,255,255,.42)", flexShrink: 0, transition: "color .2s", cursor: "pointer" }}
                            onMouseEnter={e => e.target.style.color = "var(--amber)"}
                            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,.42)"}
                        >◆ {p}</span>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* Mission/Vision/Community */
function MissionVision() {
    const cards = [
        { icon: "🎯", label: "Our Mission", color: "var(--maroon)", text: "To create opportunities for Oyo's tech-savvy to innovate, collaborate, and shape the future. We develop essential skills, cultivate collaboration, and launch successful careers in technology.", textCol: "rgba(255,255,255,.78)" },
        { icon: "🤝", label: "Our Community", color: "var(--amber)", text: "A safe enabling environment on Telegram, consisting of diverse people working together to grow a collaborative system. Smaller communities in specific cities called chapters across Oyo State.", textCol: "var(--maroon)", footer: "@oyotalenttribehq" },
        { icon: "🔭", label: "Our Vision", color: "var(--maroon-mid)", text: "To nurture well-rounded individuals with strong academic foundations, creative thinking skills, and a global perspective — driving innovation and opportunity across Oyo's tech ecosystem.", textCol: "rgba(255,255,255,.78)" },
    ];
    return (
        <section style={{ padding: "7rem 2.5rem", background: "var(--cream)" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ textAlign: "center", marginBottom: "5rem" }}>
                    <div className="s-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>Who We Are</div>
                    <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.2rem,4vw,3.2rem)", fontWeight: 800, color: "var(--maroon)", lineHeight: 1.1 }}>
                        Building Oyo's <span style={{ color: "var(--amber-dark)" }}>Tech Future</span>,<br />One Builder at a Time
                    </h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem" }}>
                    {cards.map((c, i) => (
                        <div key={i} style={{ background: c.color, padding: "2.5rem", position: "relative", overflow: "hidden" }}>
                            <div style={{ position: "absolute", inset: 0, opacity: .07, backgroundImage: `linear-gradient(45deg,var(--amber) 25%,transparent 25%),linear-gradient(-45deg,var(--amber) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,var(--amber) 75%),linear-gradient(-45deg,transparent 75%,var(--amber) 75%)`, backgroundSize: "18px 18px", backgroundPosition: "0 0,0 9px,9px -9px,-9px 0", pointerEvents: "none" }} />
                            <div style={{ position: "relative", zIndex: 1 }}>
                                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{c.icon}</div>
                                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: c.color === "var(--amber)" ? "var(--maroon)" : "var(--amber)", marginBottom: ".75rem", opacity: c.color === "var(--amber)" ? .8 : 1 }}>{c.label}</div>
                                <p style={{ fontFamily: "'Montserrat',sans-serif", color: c.textCol, lineHeight: 1.82, fontSize: ".9rem" }}>{c.text}</p>
                                {c.footer && <div style={{ marginTop: "1.25rem", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: ".8rem", color: "var(--maroon)", letterSpacing: ".07em" }}>{c.footer}</div>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* Stats */
function StatsBar() {
    return (
        <section style={{ background: "var(--maroon)", borderTop: "4px solid var(--amber)", borderBottom: "4px solid var(--amber)" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)" }}>
                {STATS.map((s, i) => (
                    <div key={i} style={{ textAlign: "center", padding: "2rem", borderRight: i < 3 ? "1px solid rgba(255,255,255,.1)" : "none" }}>
                        <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.2rem,3.5vw,3rem)", fontWeight: 800, color: "var(--amber)", lineHeight: 1 }}>{s.v}</div>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: ".82rem", color: "rgba(255,255,255,.55)", marginTop: ".4rem" }}>{s.l}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/* Programs */
function Programs() {
    return (
        <section style={{ padding: "7rem 2.5rem", background: "white" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "2rem" }}>
                    <div>
                        <div className="s-label" style={{ marginBottom: "1rem" }}>Programs & Events</div>
                        <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.2rem,4vw,3.2rem)", fontWeight: 800, color: "var(--maroon)", lineHeight: 1.1 }}>
                            Initiatives that<br /><span style={{ color: "var(--amber-dark)" }}>move the needle</span>
                        </h2>
                    </div>
                    <a href="https://talenttribe.atcafrica.com/programs" style={{ textDecoration: "none" }}><button className="btn-maroon">View All Programs</button></a>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
                    {PROGRAMS.map((p, i) => (
                        <div key={i} className="prog-card">
                            <div style={{ height: 5, background: p.color, position: "absolute", top: 0, left: 0, right: 0 }} />
                            <div style={{ paddingTop: ".75rem" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                                    <span style={{ fontSize: "1.9rem" }}>{p.emoji}</span>
                                    <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: ".6rem", fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: p.color, border: `1px solid ${p.color}40`, padding: ".2rem .55rem" }}>{p.tag}</span>
                                </div>
                                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.28rem", fontWeight: 700, color: "var(--maroon)", marginBottom: ".85rem" }}>{p.title}</h3>
                                <p style={{ fontFamily: "'Montserrat',sans-serif", color: "rgba(61,0,0,.55)", lineHeight: 1.8, fontSize: ".87rem", marginBottom: "1.5rem" }}>{p.desc}</p>
                                <a href="https://talenttribe.atcafrica.com/programs" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: ".76rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: p.color, textDecoration: "none", display: "flex", alignItems: "center", gap: ".4rem", transition: "gap .2s" }}
                                    onMouseEnter={e => e.currentTarget.style.gap = ".7rem"}
                                    onMouseLeave={e => e.currentTarget.style.gap = ".4rem"}
                                >Learn more →</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* Chapters */
function Chapters() {
    return (
        <section style={{ padding: "7rem 2.5rem", position: "relative", overflow: "hidden" }} className="pat-light">
            <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3.5rem", flexWrap: "wrap", gap: "2rem" }}>
                    <div>
                        <div className="s-label" style={{ marginBottom: "1rem" }}>Our Chapters</div>
                        <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.2rem,4vw,3.2rem)", fontWeight: 800, color: "var(--maroon)", lineHeight: 1.1 }}>
                            Everywhere<br /><span style={{ color: "var(--amber-dark)" }}>in Oyo State</span>
                        </h2>
                    </div>
                    <p style={{ maxWidth: 320, fontFamily: "'Montserrat',sans-serif", color: "rgba(61,0,0,.6)", lineHeight: 1.78, fontSize: ".92rem" }}>
                        Smaller communities of builders in specific cities, creating local impact as part of the wider TalentTribe network.
                    </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem", marginBottom: "3rem" }}>
                    {CHAPTERS.map(c => <span key={c} className="chapter-chip">{c}</span>)}
                </div>
                <div style={{ background: "var(--maroon)", padding: "3rem", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", minHeight: 180 }}>
                    <div style={{ position: "absolute", inset: 0, opacity: .08, backgroundImage: "linear-gradient(45deg,var(--amber) 25%,transparent 25%),linear-gradient(-45deg,var(--amber) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,var(--amber) 75%),linear-gradient(-45deg,transparent 75%,var(--amber) 75%)", backgroundSize: "22px 22px", backgroundPosition: "0 0,0 11px,11px -11px,-11px 0" }} />
                    <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                        <div style={{ fontSize: "2.8rem", marginBottom: ".8rem" }}>📍</div>
                        <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, color: "rgba(255,255,255,.7)", fontSize: "1rem", letterSpacing: ".08em" }}>18 CHAPTERS ACROSS OYO STATE</div>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", color: "rgba(255,255,255,.4)", fontSize: ".85rem", marginTop: ".5rem" }}>From Ibadan to Saki, Iseyin to Ogbomoso</div>
                    </div>
                </div>
                <div style={{ textAlign: "center", marginTop: "2rem" }}>
                    <a href="https://talenttribe.atcafrica.com/chapters" style={{ textDecoration: "none" }}><button className="btn-maroon">Find Your Chapter →</button></a>
                </div>
            </div>
        </section>
    );
}

/* Testimonials */
function Testimonials() {
    const small = [
        { q: "The Technical Series leveled up my skills completely. Live, hands-on sessions with real mentors — nothing beats it.", n: "Taiwo Adebisi", r: "Frontend Developer", i: "TA" },
        { q: "SheInnovates gave me the confidence and connections I needed to land my first tech role. Forever grateful.", n: "Blessing Okafor", r: "UX Designer", i: "BO" },
        { q: "BuildWithOyo is the most impactful program I've experienced. Real problems, real teams, real solutions.", n: "Seun Fadahunsi", r: "Full-Stack Engineer", i: "SF" },
        { q: "The community on Telegram is so active and supportive. Found co-founders, mentors, and my best friends here.", n: "Kola Adelabu", r: "Startup Founder", i: "KA" },
    ];
    return (
        <section style={{ padding: "7rem 2.5rem", background: "var(--cream)" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <div className="s-label" style={{ justifyContent: "center", marginBottom: "1rem" }}>What They Say</div>
                    <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.2rem,4vw,3.2rem)", fontWeight: 800, color: "var(--maroon)" }}>
                        Voices from the <span style={{ color: "var(--amber-dark)" }}>Tribe</span>
                    </h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem", alignItems: "start" }}>
                    {/* Featured testimonial */}
                    <div style={{ background: "var(--maroon)", padding: "2.5rem", position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", top: 0, right: 0, width: 65, height: 65, background: "var(--amber)", clipPath: "polygon(100% 0,0 0,100% 100%)" }} />
                        <div style={{ fontSize: "3.5rem", color: "rgba(245,160,0,.22)", fontFamily: "'Space Grotesk',sans-serif", lineHeight: 1, marginBottom: "1rem" }}>"</div>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", color: "rgba(255,255,255,.82)", lineHeight: 1.85, fontSize: "1rem", fontWeight: 500, marginBottom: "2rem", fontStyle: "italic" }}>
                            As a member of the Talent Tribe community, I've felt supported and motivated. The environment encourages growth, collaboration, and continuous learning. I'm truly grateful to be part of such a positive and empowering community.
                        </p>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--amber)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "1rem", color: "var(--maroon)", flexShrink: 0 }}>AZ</div>
                            <div>
                                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, color: "white", fontSize: ".9rem" }}>Akinlabi Zainab Ololade</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: ".72rem", color: "rgba(255,255,255,.42)", marginTop: ".2rem" }}>Community Member</div>
                            </div>
                        </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                        {small.map((t, i) => (
                            <div key={i} className="test-card">
                                <p style={{ fontFamily: "'Montserrat',sans-serif", color: "rgba(61,0,0,.7)", lineHeight: 1.78, fontSize: ".86rem", marginBottom: "1.25rem", position: "relative", zIndex: 1 }}>{t.q}</p>
                                <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
                                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--maroon)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: ".7rem", color: "white", flexShrink: 0 }}>{t.i}</div>
                                    <div>
                                        <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: ".82rem", color: "var(--maroon)" }}>{t.n}</div>
                                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: ".7rem", color: "rgba(61,0,0,.42)", marginTop: ".15rem" }}>{t.r}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* Gallery */
function Gallery() {
    const cells = [
        { label: "BuildWithOyo 2024 Demo Day", col: "span 2", row: "span 1", bg: "linear-gradient(135deg,#3D0000,#7A1010)" },
        { label: "SheInnovates Workshop", col: "span 1", row: "span 1", bg: "linear-gradient(135deg,#5C0A0A,#F5A000)" },
        { label: "Technical Series Session", col: "span 1", row: "span 1", bg: "linear-gradient(135deg,#C87D00,#3D0000)" },
        { label: "Chapter Meetup — Ogbomoso", col: "span 1", row: "span 1", bg: "linear-gradient(135deg,#3D0000,#C87D00)" },
        { label: "Community Hackathon Finals", col: "span 1", row: "span 2", bg: "linear-gradient(135deg,#7A1010,#FFD700)" },
        { label: "Team Retreat 2024", col: "span 1", row: "span 1", bg: "linear-gradient(135deg,#F5A000,#3D0000)" },
    ];
    return (
        <section style={{ padding: "7rem 2.5rem", background: "var(--maroon)" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3.5rem", flexWrap: "wrap", gap: "1.5rem" }}>
                    <div>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: ".65rem", fontFamily: "'Space Grotesk',sans-serif", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".22em", textTransform: "uppercase", color: "var(--amber)", marginBottom: "1rem" }}>
                            <span style={{ width: 28, height: 2, background: "var(--amber)", display: "block" }} />Picture Gallery
                        </div>
                        <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.2rem,4vw,3.2rem)", fontWeight: 800, color: "white", lineHeight: 1.1 }}>
                            Moments from<br /><span style={{ color: "var(--amber)" }}>the community</span>
                        </h2>
                    </div>
                    <p style={{ maxWidth: 260, fontFamily: "'Montserrat',sans-serif", color: "rgba(255,255,255,.45)", lineHeight: 1.78, fontSize: ".88rem" }}>
                        Real people, real events, real impact across Oyo State.
                    </p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gridAutoRows: "200px", gap: "1rem" }}>
                    {cells.map((c, i) => (
                        <div key={i} className="gal-cell" style={{ gridColumn: c.col, gridRow: c.row, background: c.bg }}>
                            <div style={{ position: "absolute", inset: 0, opacity: .1, backgroundImage: "linear-gradient(45deg,rgba(245,160,0,.5) 25%,transparent 25%),linear-gradient(-45deg,rgba(245,160,0,.5) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,rgba(245,160,0,.5) 75%),linear-gradient(-45deg,transparent 75%,rgba(245,160,0,.5) 75%)", backgroundSize: "14px 14px", backgroundPosition: "0 0,0 7px,7px -7px,-7px 0" }} />
                            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(61,0,0,.8) 0%,transparent 55%)" }} />
                            <div style={{ position: "absolute", bottom: "1rem", left: "1rem", right: "1rem", fontFamily: "'Space Grotesk',sans-serif", fontSize: ".76rem", fontWeight: 700, color: "rgba(255,255,255,.85)", letterSpacing: ".06em" }}>{c.label}</div>
                            <div style={{ position: "absolute", top: "1rem", right: "1rem", width: 30, height: 30, background: "var(--amber)", clipPath: "polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".65rem" }}>📸</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* CTA */
function CTA() {
    return (
        <section style={{ padding: "7rem 2.5rem", background: "var(--amber)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, opacity: .07, backgroundImage: "linear-gradient(45deg,var(--maroon) 25%,transparent 25%),linear-gradient(-45deg,var(--maroon) 25%,transparent 25%),linear-gradient(45deg,transparent 75%,var(--maroon) 75%),linear-gradient(-45deg,transparent 75%,var(--maroon) 75%)", backgroundSize: "26px 26px", backgroundPosition: "0 0,0 13px,13px -13px,-13px 0", pointerEvents: "none" }} />
            <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
                <div style={{ display: "inline-block", background: "var(--maroon)", color: "white", padding: ".3rem 1.1rem", fontFamily: "'Space Grotesk',sans-serif", fontSize: ".68rem", fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", marginBottom: "1.75rem" }}>
                    🔥 Applications Open
                </div>
                <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(2.8rem,6vw,5rem)", fontWeight: 800, color: "var(--maroon)", lineHeight: .95, marginBottom: "1.5rem" }}>
                    Join the<br />Talent Tribe<br />Community.
                </h2>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "1.02rem", color: "rgba(61,0,0,.68)", lineHeight: 1.8, maxWidth: 440, margin: "0 auto 2.5rem", fontWeight: 500 }}>
                    A community for both newbies and professionals in the Oyo ecosystem. Your tribe is waiting.
                </p>
                <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                    <a href="https://talenttribe.atcafrica.com/register" style={{ textDecoration: "none" }}>
                        <button style={{ background: "var(--maroon)", color: "white", border: "none", padding: "1rem 2.5rem", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: ".88rem", letterSpacing: ".1em", textTransform: "uppercase", cursor: "pointer", clipPath: "polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))", transition: "transform .2s,box-shadow .2s" }}
                            onMouseEnter={e => { e.target.style.transform = "translateY(-3px)"; e.target.style.boxShadow = "0 12px 36px rgba(61,0,0,.35)"; }}
                            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
                        >Join Now →</button>
                    </a>
                    <a href="https://talenttribe.atcafrica.com/community" style={{ textDecoration: "none" }}>
                        <button style={{ background: "transparent", color: "var(--maroon)", border: "2px solid var(--maroon)", padding: "1rem 2.5rem", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: ".88rem", letterSpacing: ".1em", textTransform: "uppercase", cursor: "pointer", clipPath: "polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px))", transition: "all .2s" }}
                            onMouseEnter={e => { e.target.style.background = "var(--maroon)"; e.target.style.color = "white"; }}
                            onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "var(--maroon)"; }}
                        >Learn More</button>
                    </a>
                </div>
            </div>
        </section>
    );
}

/* Footer */
function Footer() {
    const socials = [{ i: "fb", l: "Facebook", h: "https://facebook.com/oyotalenttribehq" }, { i: "ig", l: "Instagram", h: "https://instagram.com/oyotalenttribehq" }, { i: "in", l: "LinkedIn", h: "https://linkedin.com/company/oyotalenttribehq" }, { i: "sl", l: "Slack", h: "#" }, { i: "x", l: "X", h: "https://x.com/oyotalenttribehq" }];
    const groups = {
        "About": [{ l: "About Us", h: "https://talenttribe.atcafrica.com/about" }, { l: "Team", h: "https://talenttribe.atcafrica.com/team" }, { l: "Initiatives", h: "https://talenttribe.atcafrica.com/initiatives" }],
        "Community": [{ l: "Join Now", h: "https://talenttribe.atcafrica.com/register" }, { l: "Chapters", h: "https://talenttribe.atcafrica.com/chapters" }, { l: "Ecosystem", h: "https://talenttribe.atcafrica.com/ecosystem" }],
        "Programs": [{ l: "SheInnovates", h: "https://talenttribe.atcafrica.com/programs" }, { l: "BuildWithOyo", h: "https://talenttribe.atcafrica.com/programs" }, { l: "Technical Series", h: "https://talenttribe.atcafrica.com/programs" }],
        "Connect": [{ l: "Blog", h: "https://talenttribe.atcafrica.com/blog" }, { l: "Login", h: "https://talenttribe.atcafrica.com/login" }, { l: "Donate a Talent", h: "https://talenttribe.atcafrica.com/donate" }],
    };
    return (
        <footer style={{ background: "var(--ink)", borderTop: "4px solid var(--amber)" }}>
            <div style={{ height: 8 }} className="pat-dark" />
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "4rem 2.5rem 2rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3.5rem" }}>
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.25rem" }}>
                            <Logo size={34} white />
                            <div>
                                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "1rem", letterSpacing: ".1em", color: "white", lineHeight: 1 }}>TALENT</div>
                                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: ".58rem", letterSpacing: ".3em", color: "var(--amber)", lineHeight: 1 }}>TRIBE</div>
                            </div>
                        </div>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", color: "rgba(255,255,255,.35)", fontSize: ".84rem", lineHeight: 1.78, maxWidth: 230, marginBottom: "1.5rem" }}>
                            Building Oyo's tech ecosystem through collaboration, innovation, and community. Learn · Grow · Connect.
                        </p>
                        <div style={{ display: "flex", gap: ".55rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                            {socials.map(s => (
                                <a key={s.i} href={s.h} target="_blank" rel="noopener" title={s.l} style={{ width: 32, height: 32, background: "rgba(245,160,0,.1)", border: "1px solid rgba(245,160,0,.18)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: ".58rem", color: "rgba(255,255,255,.48)", textDecoration: "none", letterSpacing: 0, transition: "all .2s", textTransform: "uppercase" }}
                                    onMouseEnter={e => { e.currentTarget.style.background = "var(--amber)"; e.currentTarget.style.color = "var(--maroon)"; e.currentTarget.style.borderColor = "var(--amber)"; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(245,160,0,.1)"; e.currentTarget.style.color = "rgba(255,255,255,.48)"; e.currentTarget.style.borderColor = "rgba(245,160,0,.18)"; }}
                                >{s.i}</a>
                            ))}
                        </div>
                        <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: ".72rem", fontWeight: 600, color: "rgba(245,160,0,.55)", letterSpacing: ".08em" }}>@oyotalenttribehq</div>
                    </div>
                    {Object.entries(groups).map(([g, items]) => (
                        <div key={g}>
                            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: ".68rem", letterSpacing: ".18em", textTransform: "uppercase", color: "rgba(255,255,255,.28)", marginBottom: "1.25rem" }}>{g}</div>
                            <div style={{ display: "flex", flexDirection: "column", gap: ".7rem" }}>
                                {items.map(item => <a key={item.l} href={item.h} className="f-link">{item.l}</a>)}
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{ borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: "1.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: ".76rem", color: "rgba(255,255,255,.22)" }}>© 2024 TalentTribe. All rights reserved.</div>
                    <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".12em", color: "rgba(245,160,0,.38)" }}>LEARN · GROW · CONNECT</div>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: ".76rem", color: "rgba(255,255,255,.22)" }}>Built with ❤️ in Ibadan, Nigeria</div>
                </div>
            </div>
            <div style={{ height: 8 }} className="pat-dark" />
        </footer>
    );
}

export default function Talenttribe() {
    return (
        <>
            <style>{CSS}</style>
            <Cursor />
            <Navbar />
            <main>
                <Hero />
                <Partners />
                <MissionVision />
                <StatsBar />
                <Programs />
                <Chapters />
                <Testimonials />
                <Gallery />
                <CTA />
            </main>
            <Footer />
        </>
    );
}