import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Syne:wght@400;600;700;800&family=Syne+Mono&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --crimson: #8B1A1A;
    --crimson-dark: #5C0E0E;
    --crimson-light: #C0392B;
    --crimson-glow: rgba(139,26,26,0.4);
    --ink: #0D0D0D;
    --charcoal: #141414;
  }

  html { scroll-behavior: smooth; }
  body { background: var(--ink); color: white; font-family: 'Syne', sans-serif; overflow-x: hidden; cursor: none; }

  .cursor { position: fixed; width: 10px; height: 10px; background: var(--crimson-light); border-radius: 50%; pointer-events: none; z-index: 9999; transition: transform 0.1s; transform: translate(-50%,-50%); }
  .cursor-ring { position: fixed; width: 34px; height: 34px; border: 1.5px solid rgba(192,57,43,0.45); border-radius: 50%; pointer-events: none; z-index: 9998; transition: transform 0.3s ease; transform: translate(-50%,-50%); }

  @keyframes fadeUp { from { opacity:0; transform:translateY(36px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes scaleX { from { transform:scaleX(0); } to { transform:scaleX(1); } }
  @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-14px); } }
  @keyframes spin-slow { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
  @keyframes marquee { from { transform:translateX(0); } to { transform:translateX(-50%); } }
  @keyframes pulse-ring { 0% { transform:translate(-50%,-50%) scale(1); opacity:0.5; } 100% { transform:translate(-50%,-50%) scale(2.4); opacity:0; } }

  .nav-link { color:rgba(255,255,255,0.65); text-decoration:none; font-size:0.85rem; font-weight:700; letter-spacing:0.07em; text-transform:uppercase; position:relative; transition:color 0.2s; }
  .nav-link::after { content:''; position:absolute; bottom:-4px; left:0; right:0; height:1.5px; background:var(--crimson-light); transform:scaleX(0); transform-origin:left; transition:transform 0.3s; }
  .nav-link:hover { color:white; }
  .nav-link:hover::after { transform:scaleX(1); }

  .btn-primary { background:var(--crimson); color:white; border:none; padding:0.85rem 2rem; font-family:'Syne',sans-serif; font-size:0.85rem; font-weight:800; letter-spacing:0.1em; text-transform:uppercase; cursor:pointer; position:relative; overflow:hidden; transition:transform 0.2s, box-shadow 0.2s; clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px)); }
  .btn-primary::before { content:''; position:absolute; inset:0; background:var(--crimson-light); transform:translateX(-100%); transition:transform 0.35s ease; }
  .btn-primary:hover { transform:translateY(-3px); box-shadow:0 12px 36px var(--crimson-glow); }
  .btn-primary:hover::before { transform:translateX(0); }
  .btn-primary span { position:relative; z-index:1; }

  .btn-ghost { background:transparent; color:rgba(255,255,255,0.75); border:1px solid rgba(255,255,255,0.22); padding:0.85rem 2rem; font-family:'Syne',sans-serif; font-size:0.85rem; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; cursor:pointer; transition:all 0.2s; clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px)); }
  .btn-ghost:hover { border-color:rgba(255,255,255,0.6); color:white; background:rgba(255,255,255,0.05); }

  .role-chip { border:1px solid rgba(255,255,255,0.18); color:rgba(255,255,255,0.6); padding:0.4rem 1.1rem; font-size:0.78rem; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; cursor:pointer; transition:all 0.25s; clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%); }
  .role-chip:hover { border-color:var(--crimson-light); color:white; background:rgba(139,26,26,0.18); }

  .section-label { font-size:0.7rem; font-weight:700; letter-spacing:0.22em; text-transform:uppercase; color:var(--crimson-light); display:flex; align-items:center; gap:0.7rem; }
  .section-label::before { content:''; width:30px; height:1.5px; background:var(--crimson-light); display:block; flex-shrink:0; }

  .stat-card { border:1px solid rgba(255,255,255,0.06); background:var(--ink); padding:2rem; position:relative; overflow:hidden; transition:transform 0.3s, border-color 0.3s; }
  .stat-card::before { content:''; position:absolute; top:0; left:0; width:3px; height:100%; background:var(--crimson); transform:scaleY(0); transform-origin:top; transition:transform 0.35s; }
  .stat-card:hover { transform:translateY(-4px); border-color:rgba(139,26,26,0.4); }
  .stat-card:hover::before { transform:scaleY(1); }

  .feature-card { background:var(--charcoal); border:1px solid rgba(255,255,255,0.05); padding:2.5rem; position:relative; overflow:hidden; transition:transform 0.3s, border-color 0.3s, box-shadow 0.3s; }
  .feature-card::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(139,26,26,0.1) 0%,transparent 60%); opacity:0; transition:opacity 0.3s; pointer-events:none; }
  .feature-card:hover { transform:translateY(-6px); border-color:rgba(139,26,26,0.35); box-shadow:0 20px 50px rgba(0,0,0,0.5); }
  .feature-card:hover::after { opacity:1; }

  .team-card { position:relative; overflow:hidden; background:var(--charcoal); border:1px solid rgba(255,255,255,0.06); transition:transform 0.3s, box-shadow 0.3s; }
  .team-card:hover { transform:translateY(-8px); box-shadow:0 24px 60px rgba(0,0,0,0.6); }
  .team-overlay { position:absolute; inset:0; background:linear-gradient(to top,rgba(10,0,0,0.92) 0%,rgba(139,26,26,0.25) 60%,transparent 100%); opacity:0; transition:opacity 0.35s; }
  .team-card:hover .team-overlay { opacity:1; }

  .testimonial-card { background:var(--charcoal); border:1px solid rgba(255,255,255,0.06); padding:2.5rem; position:relative; cursor:pointer; transition:all 0.4s ease; }
  .testimonial-card::before { content:'"'; position:absolute; top:0.75rem; right:1.25rem; font-family:'Playfair Display',serif; font-size:6rem; color:rgba(139,26,26,0.18); line-height:1; pointer-events:none; }

  .cta-bg { background:linear-gradient(140deg, var(--crimson-dark) 0%, var(--crimson) 55%, #A82222 100%); position:relative; overflow:hidden; }
  .cta-bg::before { content:''; position:absolute; inset:0; background:radial-gradient(circle at 15% 50%,rgba(255,255,255,0.06) 0%,transparent 55%); }
  .cta-bg::after { content:''; position:absolute; width:700px; height:700px; border:1px solid rgba(255,255,255,0.07); border-radius:50%; top:-250px; right:-250px; }

  .grid-noise { background-image:linear-gradient(rgba(255,255,255,0.013) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.013) 1px,transparent 1px); background-size:65px 65px; }

  .timeline-item { position:relative; padding-left:2.75rem; padding-bottom:2.5rem; }
  .timeline-item::before { content:''; position:absolute; left:0; top:5px; width:11px; height:11px; background:var(--crimson); border-radius:50%; box-shadow:0 0 0 4px rgba(139,26,26,0.2); }
  .timeline-item::after { content:''; position:absolute; left:4.5px; top:20px; width:2px; bottom:0; background:linear-gradient(to bottom,rgba(139,26,26,0.45),transparent); }
  .timeline-item:last-child::after { display:none; }

  .marquee-track { display:flex; gap:4rem; align-items:center; animation:marquee 24s linear infinite; white-space:nowrap; }

  input, textarea { background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.1); color:white; padding:0.9rem 1.2rem; font-family:'Syne',sans-serif; font-size:0.88rem; width:100%; outline:none; transition:border-color 0.2s; }
  input:focus, textarea:focus { border-color:var(--crimson-light); }
  input::placeholder, textarea::placeholder { color:rgba(255,255,255,0.28); }

  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-track { background:var(--ink); }
  ::-webkit-scrollbar-thumb { background:var(--crimson); }
`;

const STATS = [
  { value: "2,400+", label: "Community Members", desc: "Builders, creators & innovators" },
  { value: "18+",    label: "Active Chapters",    desc: "Across Oyo state" },
  { value: "120+",   label: "Events Hosted",      desc: "Hackathons, workshops & meetups" },
  { value: "95%",    label: "Placement Rate",     desc: "Of members land opportunities" },
];

const FEATURES = [
  { icon: "⬡", title: "Developer Collective",  tag: "TECH",      desc: "Full-stack, mobile, blockchain, AI/ML — join squads building real products. Weekly code reviews, pair programming sessions, and project showcases." },
  { icon: "◈", title: "Design Guild",           tag: "CREATIVE",  desc: "UI/UX, product design, motion, and brand — collaborate with creatives who ship. Design sprints, critique circles, and portfolio reviews." },
  { icon: "◎", title: "Community Managers",     tag: "GROWTH",    desc: "The connective tissue of the ecosystem. Learn community strategy, event operations, and ecosystem development from practitioners." },
  { icon: "◉", title: "Startup Lab",            tag: "VENTURE",   desc: "From idea to MVP. Mentorship from founders, access to seed networks, and a co-working environment built to ship." },
  { icon: "⬟", title: "Talent Network",         tag: "CAREERS",   desc: "Get matched with opportunities across the Oyo tech ecosystem. Our placement team connects top builders with companies that matter." },
  { icon: "⊞", title: "Learning Tracks",        tag: "EDUCATION", desc: "Structured paths for every skill level — from web fundamentals to advanced system design. Learn from builders who've done it." },
];

const TEAM = [
  { name: "Adeola Bankole",      role: "Founder & CEO",        initials: "AB", color: "#8B1A1A" },
  { name: "Chukwuemeka Nwosu",   role: "Head of Community",    initials: "CN", color: "#5C3317" },
  { name: "Fatima Al-Hassan",    role: "Tech Lead",            initials: "FA", color: "#1A3A5C" },
  { name: "Oluwaseun Adeyemi",   role: "Design Director",      initials: "OA", color: "#2D5C1A" },
];

const TESTIMONIALS = [
  { quote: "TalentTribe didn't just give me skills — it gave me a tribe. I went from a bootcamp grad to senior engineer within 18 months through the network and mentorship here.", name: "Kayode Adeleke",  role: "Senior Engineer, Flutterwave", initials: "KA" },
  { quote: "The design guild completely transformed how I approach product. I shipped my first SaaS product after just 3 months of being a member. The peer feedback is unmatched.", name: "Ngozi Okafor",    role: "Product Designer, Paystack",   initials: "NO" },
  { quote: "I came as a Community Manager intern. I left as Head of Ecosystem at a Series B startup. TalentTribe's network is deeply real and deeply effective.",                     name: "Ibrahim Musa",    role: "Head of Ecosystem, Bitmama",   initials: "IM" },
];

const TIMELINE = [
  { year: "2020", title: "Founded",              desc: "Born in a co-working space in Ibadan with 12 founding members and one shared laptop." },
  { year: "2021", title: "First 500 Members",    desc: "Rapid growth through hackathons, word of mouth, and a scrappy community-first approach." },
  { year: "2022", title: "Partner Network",       desc: "Secured partnerships with Enforca, Mind AI & Tranarc to fund community programs." },
  { year: "2023", title: "18 Chapters",           desc: "Took the model city-wide, embedding chapters in universities and innovation hubs across Oyo." },
  { year: "2024", title: "2,400 Strong",          desc: "Became the largest tech community in Oyo with over ₦50M in opportunities created for members." },
];

const PARTNERS = ["Enforca", "Mind AI", "Tranarc", "Blockchain Hub", "Techpoint", "Ventures Platform"];

// ── Cursor ──────────────────────────────────────────────────────────────────
function Cursor() {
  const dot  = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (dot.current)  { dot.current.style.left  = e.clientX + "px"; dot.current.style.top  = e.clientY + "px"; }
      if (ring.current) { ring.current.style.left = e.clientX + "px"; ring.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <>
      <div ref={dot}  className="cursor" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}

// ── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:50,
      padding:"0 3rem", height:70,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      background: scrolled ? "rgba(13,13,13,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
      transition:"all 0.4s",
    }}>
      {/* Logo */}
      <div style={{display:"flex",alignItems:"center",gap:11}}>
        <div style={{width:36,height:36,background:"var(--crimson)",clipPath:"polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:"0.85rem"}}>T</div>
        <div>
          <div style={{fontWeight:800,fontSize:"1rem",letterSpacing:"0.12em",lineHeight:1}}>TALENT</div>
          <div style={{fontFamily:"'Syne Mono',monospace",fontSize:"0.58rem",letterSpacing:"0.28em",color:"var(--crimson-light)",lineHeight:1}}>TRIBE</div>
        </div>
      </div>
      {/* Links */}
      <div style={{display:"flex",gap:"2.25rem"}}>
        {["About us","Team","Communities","Blog","Our Chapters"].map(l=>(
          <a key={l} href="#" className="nav-link">{l}</a>
        ))}
      </div>
      {/* Actions */}
      <div style={{display:"flex",gap:"1rem",alignItems:"center"}}>
        <a href="#" className="nav-link">Register</a>
        <button className="btn-primary" style={{padding:"0.5rem 1.35rem",fontSize:"0.8rem"}}><span>Login</span></button>
      </div>
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{
      minHeight:"100vh",
      background:"linear-gradient(155deg,#0D0D0D 0%,#130404 40%,#1C0707 70%,#0D0D0D 100%)",
      display:"flex",alignItems:"center",
      position:"relative",overflow:"hidden",
    }} className="grid-noise">
      {/* Glow orb */}
      <div style={{position:"absolute",right:"10%",top:"20%",width:520,height:520,background:"radial-gradient(circle,rgba(139,26,26,0.32) 0%,transparent 70%)",borderRadius:"50%",pointerEvents:"none",animation:"float 9s ease-in-out infinite"}} />
      {/* Pulse rings */}
      {[1,2,3].map(i=>(
        <div key={i} style={{position:"absolute",right:"calc(10% + 260px)",top:"calc(20% + 260px)",width:320,height:320,border:"1px solid rgba(139,26,26,0.12)",borderRadius:"50%",transform:"translate(50%,-50%)",animation:`pulse-ring 4s ease-out ${i*1.4}s infinite`,pointerEvents:"none"}} />
      ))}
      {/* Spinning ring */}
      <div style={{position:"absolute",right:"4%",bottom:"12%",width:160,height:160,border:"1px solid rgba(139,26,26,0.18)",borderRadius:"50%",animation:"spin-slow 22s linear infinite",opacity:.5,pointerEvents:"none"}}>
        {[0,90,180,270].map(d=>(
          <div key={d} style={{position:"absolute",top:"50%",left:"50%",width:7,height:7,background:"var(--crimson)",borderRadius:"50%",transform:`rotate(${d}deg) translateX(80px) translate(-50%,-50%)`}} />
        ))}
      </div>

      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 3rem",width:"100%",paddingTop:80}}>
        <div style={{maxWidth:660}}>
          {/* Badge */}
          <div style={{display:"inline-block",border:"1px solid rgba(139,26,26,0.5)",background:"rgba(139,26,26,0.12)",color:"#E07070",padding:"0.3rem 1rem",fontSize:"0.75rem",fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase",marginBottom:"1.75rem",animation:"fadeUp 0.6s ease both"}}>
            🔥 &nbsp;Oyo's Premier Tech Community
          </div>

          {/* Title */}
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(3.2rem,7vw,7rem)",fontWeight:900,lineHeight:0.92,marginBottom:"1.5rem",animation:"fadeUp 0.7s ease 0.1s both"}}>
            Connecting<br />
            <span style={{WebkitTextStroke:"2px rgba(255,255,255,0.2)",color:"transparent"}}>Ecosystem</span><br />
            Builder's
          </h1>

          {/* Accent bar */}
          <div style={{height:3,width:110,background:"linear-gradient(90deg,var(--crimson),var(--crimson-light))",marginBottom:"1.5rem",transformOrigin:"left",animation:"scaleX 0.9s ease 0.5s both"}} />

          <p style={{fontSize:"1.05rem",lineHeight:1.82,color:"rgba(255,255,255,0.55)",maxWidth:490,marginBottom:"2.5rem",animation:"fadeUp 0.7s ease 0.3s both"}}>
            A community of creative minds driving the Oyo ecosystem through Innovation, bold execution, and radical collaboration.
          </p>

          <div style={{display:"flex",gap:"0.9rem",marginBottom:"1.75rem",flexWrap:"wrap",animation:"fadeUp 0.7s ease 0.4s both"}}>
            <button className="btn-ghost">Who we are</button>
            <button className="btn-primary"><span>Join our Community &nbsp;➤</span></button>
            <button className="btn-ghost">Login</button>
          </div>

          <div style={{display:"flex",gap:"0.7rem",flexWrap:"wrap",animation:"fadeUp 0.7s ease 0.5s both"}}>
            {["Developer","Designer","Community Manager"].map(r=>(
              <span key={r} className="role-chip">{r}</span>
            ))}
          </div>
        </div>

        {/* Floating badge */}
        <div style={{position:"absolute",right:"6%",bottom:"18%",background:"rgba(13,13,13,0.92)",border:"1px solid rgba(139,26,26,0.4)",backdropFilter:"blur(12px)",padding:"1.25rem 1.75rem",animation:"float 6s ease-in-out 0.8s infinite"}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:"2.2rem",fontWeight:900,lineHeight:1}}>2,400+</div>
          <div style={{fontSize:"0.7rem",fontWeight:700,letterSpacing:"0.14em",color:"var(--crimson-light)",textTransform:"uppercase",marginTop:4}}>Active Members</div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{position:"absolute",bottom:"2.5rem",left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem",opacity:.4,animation:"fadeIn 1.2s ease 1.5s both"}}>
        <span style={{fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.22em",textTransform:"uppercase"}}>Scroll</span>
        <div style={{width:1,height:44,background:"linear-gradient(to bottom,white,transparent)"}} />
      </div>
    </section>
  );
}

// ── Partners ─────────────────────────────────────────────────────────────────
function Partners() {
  const all = [...PARTNERS,...PARTNERS];
  return (
    <section style={{background:"var(--charcoal)",borderTop:"1px solid rgba(255,255,255,0.05)",borderBottom:"1px solid rgba(255,255,255,0.05)",padding:"1.6rem 0",overflow:"hidden"}}>
      <div style={{display:"flex",alignItems:"center"}}>
        <div style={{flexShrink:0,padding:"0 2.5rem",borderRight:"1px solid rgba(255,255,255,0.07)",marginRight:"2.5rem",fontSize:"0.68rem",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(255,255,255,0.3)",whiteSpace:"nowrap"}}>
          Our Admirable Partners
        </div>
        <div style={{overflow:"hidden",flex:1}}>
          <div className="marquee-track">
            {all.map((p,i)=>(
              <span key={i} style={{fontWeight:800,fontSize:"0.82rem",letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(255,255,255,0.3)",transition:"color 0.2s",cursor:"pointer",flexShrink:0}}
                onMouseEnter={e=>e.target.style.color="white"}
                onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.3)"}
              >◆ {p}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Stats ─────────────────────────────────────────────────────────────────────
function Stats() {
  return (
    <section style={{padding:"7rem 3rem",background:"var(--ink)"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"4rem",gap:"3rem",flexWrap:"wrap"}}>
          <div>
            <div className="section-label" style={{marginBottom:"1rem"}}>By the numbers</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.4rem,4vw,3.4rem)",fontWeight:700,lineHeight:1.1}}>
              A community that<br /><em style={{color:"var(--crimson-light)"}}>moves the needle</em>
            </h2>
          </div>
          <p style={{color:"rgba(255,255,255,0.45)",maxWidth:300,lineHeight:1.75,fontSize:"0.93rem"}}>
            Numbers don't tell the whole story, but they paint a picture of what's possible when builders unite.
          </p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1.5px",background:"rgba(255,255,255,0.05)"}}>
          {STATS.map((s,i)=>(
            <div key={i} className="stat-card">
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.4rem,3.5vw,3.4rem)",fontWeight:900,lineHeight:1,marginBottom:"0.65rem"}}>{s.value}</div>
              <div style={{fontWeight:700,fontSize:"0.82rem",letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:"0.35rem"}}>{s.label}</div>
              <div style={{fontSize:"0.8rem",color:"rgba(255,255,255,0.38)",lineHeight:1.55}}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Features ──────────────────────────────────────────────────────────────────
function Features() {
  return (
    <section style={{padding:"7rem 0",background:"var(--charcoal)",position:"relative",overflow:"hidden"}} className="grid-noise">
      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 3rem"}}>
        <div style={{display:"flex",alignItems:"flex-end",gap:"4rem",marginBottom:"5rem",flexWrap:"wrap"}}>
          <div style={{flex:1,minWidth:260}}>
            <div className="section-label" style={{marginBottom:"1rem"}}>What we offer</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.4rem,4vw,3.6rem)",fontWeight:700,lineHeight:1.05}}>
              Built for builders.<br />
              <span style={{WebkitTextStroke:"1.5px rgba(255,255,255,0.22)",color:"transparent"}}>Every kind.</span>
            </h2>
          </div>
          <p style={{flex:1,minWidth:260,color:"rgba(255,255,255,0.45)",lineHeight:1.8,fontSize:"0.95rem",maxWidth:400}}>
            Whether you write code, craft interfaces, or build movements — TalentTribe has a home for you. Six specialized tracks, one unified community.
          </p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1px",background:"rgba(255,255,255,0.05)"}}>
          {FEATURES.map((f,i)=>(
            <div key={i} className="feature-card">
              <div style={{position:"relative",zIndex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1.5rem"}}>
                  <span style={{fontSize:"1.9rem",color:"var(--crimson-light)"}}>{f.icon}</span>
                  <span style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--crimson-light)",border:"1px solid rgba(192,57,43,0.28)",padding:"0.2rem 0.55rem"}}>{f.tag}</span>
                </div>
                <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"1.3rem",fontWeight:700,marginBottom:"0.9rem",lineHeight:1.2}}>{f.title}</h3>
                <p style={{color:"rgba(255,255,255,0.45)",lineHeight:1.75,fontSize:"0.88rem"}}>{f.desc}</p>
                <div style={{marginTop:"1.6rem",fontSize:"0.78rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--crimson-light)",display:"flex",alignItems:"center",gap:"0.5rem",cursor:"pointer"}}>
                  Learn more <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section style={{padding:"8rem 3rem",background:"var(--ink)"}}>
      <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"5rem",alignItems:"center"}}>
        {/* Visual timeline panel */}
        <div style={{position:"relative"}}>
          <div style={{background:"linear-gradient(140deg,#130404 0%,var(--crimson-dark) 55%,#200808 100%)",padding:"3rem",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(circle at 40% 60%,rgba(192,57,43,0.22) 0%,transparent 60%)",pointerEvents:"none"}} />
            <div className="section-label" style={{marginBottom:"2rem",position:"relative",zIndex:1}}>Our Story</div>
            {TIMELINE.map((t,i)=>(
              <div key={i} className="timeline-item" style={{position:"relative",zIndex:1}}>
                <div style={{fontFamily:"'Syne Mono',monospace",fontSize:"0.68rem",color:"var(--crimson-light)",marginBottom:"0.22rem",letterSpacing:"0.1em"}}>{t.year}</div>
                <div style={{fontWeight:700,fontSize:"0.88rem",marginBottom:"0.28rem"}}>{t.title}</div>
                <div style={{fontSize:"0.78rem",color:"rgba(255,255,255,0.42)",lineHeight:1.6}}>{t.desc}</div>
              </div>
            ))}
          </div>
          {/* accent corner */}
          <div style={{position:"absolute",bottom:-20,right:-20,width:100,height:100,background:"var(--crimson)",zIndex:-1}} />
        </div>
        {/* Text */}
        <div>
          <div className="section-label" style={{marginBottom:"1.25rem"}}>Who we are</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.1rem,3.2vw,3rem)",fontWeight:700,lineHeight:1.1,marginBottom:"1.75rem"}}>
            We believe Oyo's<br />tech future is built<br /><em style={{color:"var(--crimson-light)"}}>here, by us.</em>
          </h2>
          <p style={{color:"rgba(255,255,255,0.5)",lineHeight:1.85,marginBottom:"1.4rem",fontSize:"0.95rem"}}>
            TalentTribe was born from a simple belief: that world-class talent exists in Ibadan and across Oyo — it just needs the right environment to flourish. We're not a bootcamp. We're not a coworking space. We're a living, breathing ecosystem.
          </p>
          <p style={{color:"rgba(255,255,255,0.5)",lineHeight:1.85,marginBottom:"2.5rem",fontSize:"0.95rem"}}>
            Part skill-building community, part talent network, part innovation lab — we exist to close the gap between raw potential and realized impact for every builder in Oyo.
          </p>
          <button className="btn-primary"><span>Read our Full Story &nbsp;→</span></button>
        </div>
      </div>
    </section>
  );
}

// ── Team ──────────────────────────────────────────────────────────────────────
function Team() {
  return (
    <section style={{padding:"7rem 3rem",background:"var(--charcoal)"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"5rem"}}>
          <div className="section-label" style={{justifyContent:"center",marginBottom:"1rem"}}>The People</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.4rem,4vw,3.4rem)",fontWeight:700}}>
            Faces behind the <em style={{color:"var(--crimson-light)"}}>mission</em>
          </h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"1.5rem"}}>
          {TEAM.map((m,i)=>(
            <div key={i} className="team-card">
              <div style={{height:240,background:`linear-gradient(135deg,${m.color} 0%,#0D0D0D 100%)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(circle at 30% 30%,rgba(255,255,255,0.07) 0%,transparent 55%)"}} />
                <div style={{width:72,height:72,borderRadius:"50%",background:"rgba(255,255,255,0.1)",border:"2px solid rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Playfair Display',serif",fontSize:"1.6rem",fontWeight:700,position:"relative",zIndex:1}}>{m.initials}</div>
                <div className="team-overlay" />
              </div>
              <div style={{padding:"1.2rem 1.4rem"}}>
                <div style={{fontWeight:700,fontSize:"0.9rem",marginBottom:"0.22rem"}}>{m.name}</div>
                <div style={{fontSize:"0.72rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--crimson-light)"}}>{m.role}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:"3rem"}}>
          <button className="btn-ghost">Meet the Full Team &nbsp;→</button>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────
function Testimonials() {
  const [active,setActive] = useState(0);
  return (
    <section style={{padding:"7rem 3rem",background:"var(--ink)"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"4rem",flexWrap:"wrap",gap:"2rem"}}>
          <div>
            <div className="section-label" style={{marginBottom:"1rem"}}>Member Stories</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.2rem,3.5vw,3.2rem)",fontWeight:700,lineHeight:1.1}}>
              Don't take our word<br /><em style={{color:"var(--crimson-light)"}}>for it.</em>
            </h2>
          </div>
          <div style={{display:"flex",gap:"0.65rem",alignItems:"center"}}>
            {TESTIMONIALS.map((_,i)=>(
              <button key={i} onClick={()=>setActive(i)} style={{width:i===active?30:9,height:9,borderRadius:6,background:i===active?"var(--crimson-light)":"rgba(255,255,255,0.18)",border:"none",cursor:"pointer",transition:"all 0.3s"}} />
            ))}
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1.5rem"}}>
          {TESTIMONIALS.map((t,i)=>(
            <div key={i} className="testimonial-card" style={{opacity:i===active?1:0.4,transform:i===active?"scale(1.02)":"scale(1)"}} onClick={()=>setActive(i)}>
              <p style={{color:"rgba(255,255,255,0.72)",lineHeight:1.8,fontSize:"0.93rem",marginBottom:"1.75rem",position:"relative",zIndex:1}}>{t.quote}</p>
              <div style={{display:"flex",alignItems:"center",gap:"0.9rem"}}>
                <div style={{width:42,height:42,borderRadius:"50%",background:"var(--crimson)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:"0.82rem",flexShrink:0}}>{t.initials}</div>
                <div>
                  <div style={{fontWeight:700,fontSize:"0.86rem"}}>{t.name}</div>
                  <div style={{fontSize:"0.73rem",color:"rgba(255,255,255,0.38)",marginTop:2}}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="cta-bg" style={{padding:"8rem 3rem"}}>
      <div style={{maxWidth:760,margin:"0 auto",textAlign:"center",position:"relative",zIndex:1}}>
        <div style={{display:"inline-block",border:"1px solid rgba(255,255,255,0.28)",padding:"0.28rem 0.9rem",fontSize:"0.68rem",fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",marginBottom:"1.75rem",opacity:.8}}>
          Limited spots available
        </div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.8rem,6vw,5.5rem)",fontWeight:900,lineHeight:0.93,marginBottom:"1.6rem"}}>
          Ready to join<br /><em>the tribe?</em>
        </h2>
        <p style={{fontSize:"1.05rem",color:"rgba(255,255,255,0.72)",lineHeight:1.78,maxWidth:460,margin:"0 auto 2.5rem"}}>
          Applications for the next cohort are open. Join 2,400+ builders already inside the most impactful tech community in Oyo.
        </p>
        <div style={{display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap"}}>
          <button style={{background:"white",color:"var(--crimson-dark)",border:"none",padding:"1rem 2.5rem",fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"0.88rem",letterSpacing:"0.1em",textTransform:"uppercase",cursor:"pointer",clipPath:"polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))",transition:"transform 0.2s,box-shadow 0.2s"}}
            onMouseEnter={e=>{e.target.style.transform="translateY(-3px)";e.target.style.boxShadow="0 12px 36px rgba(0,0,0,0.3)"}}
            onMouseLeave={e=>{e.target.style.transform="translateY(0)";e.target.style.boxShadow="none"}}
          >Apply Now →</button>
          <button style={{background:"transparent",color:"white",border:"1.5px solid rgba(255,255,255,0.45)",padding:"1rem 2.5rem",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"0.88rem",letterSpacing:"0.1em",textTransform:"uppercase",cursor:"pointer",clipPath:"polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))",transition:"all 0.2s"}}
            onMouseEnter={e=>e.target.style.background="rgba(255,255,255,0.1)"}
            onMouseLeave={e=>e.target.style.background="transparent"}
          >Learn More</button>
        </div>
      </div>
    </section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section style={{padding:"7rem 3rem",background:"var(--charcoal)"}} className="grid-noise">
      <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"5rem",alignItems:"start"}}>
        <div>
          <div className="section-label" style={{marginBottom:"1.25rem"}}>Get in Touch</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(2.1rem,3.2vw,3rem)",fontWeight:700,lineHeight:1.1,marginBottom:"1.5rem"}}>
            Have a question?<br /><em style={{color:"var(--crimson-light)"}}>We're listening.</em>
          </h2>
          <p style={{color:"rgba(255,255,255,0.46)",lineHeight:1.82,marginBottom:"2.5rem",fontSize:"0.93rem"}}>
            Whether you want to partner with us, join as a speaker, or just say hi — our inbox is always open.
          </p>
          {[{icon:"📍",label:"Location",value:"Ibadan, Oyo State, Nigeria"},{icon:"📧",label:"Email",value:"hello@talenttribe.ng"},{icon:"🐦",label:"Twitter",value:"@TalentTribeNG"}].map(c=>(
            <div key={c.label} style={{display:"flex",gap:"1rem",alignItems:"flex-start",marginBottom:"1.4rem"}}>
              <span style={{fontSize:"1.1rem",marginTop:2}}>{c.icon}</span>
              <div>
                <div style={{fontSize:"0.68rem",fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase",color:"rgba(255,255,255,0.32)",marginBottom:"0.18rem"}}>{c.label}</div>
                <div style={{fontSize:"0.92rem",color:"rgba(255,255,255,0.78)"}}>{c.value}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
            <input placeholder="Your name" />
            <input placeholder="Your email" type="email" />
          </div>
          <input placeholder="Subject" />
          <textarea placeholder="Your message..." rows={5} style={{resize:"vertical"}} />
          <button className="btn-primary" style={{alignSelf:"flex-start"}}><span>Send Message &nbsp;→</span></button>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const links = {
    Community: ["About us","Our Chapters","Blog","Events"],
    Programs:  ["Developer Track","Design Guild","Community Managers","Startup Lab"],
    Connect:   ["Twitter","Instagram","LinkedIn","WhatsApp"],
  };
  return (
    <footer style={{background:"var(--ink)",borderTop:"1px solid rgba(255,255,255,0.05)",padding:"4rem 3rem 2rem"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:"4rem",marginBottom:"4rem"}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:11,marginBottom:"1.25rem"}}>
              <div style={{width:32,height:32,background:"var(--crimson)",clipPath:"polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:"0.8rem"}}>T</div>
              <div>
                <div style={{fontWeight:800,fontSize:"0.95rem",letterSpacing:"0.12em",lineHeight:1}}>TALENT</div>
                <div style={{fontFamily:"'Syne Mono',monospace",fontSize:"0.55rem",letterSpacing:"0.26em",color:"var(--crimson-light)"}}>TRIBE</div>
              </div>
            </div>
            <p style={{color:"rgba(255,255,255,0.36)",fontSize:"0.85rem",lineHeight:1.75,maxWidth:250}}>
              Building Africa's next generation of tech ecosystem builders, one community at a time.
            </p>
          </div>
          {Object.entries(links).map(([group,items])=>(
            <div key={group}>
              <div style={{fontWeight:700,fontSize:"0.7rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(255,255,255,0.3)",marginBottom:"1.25rem"}}>{group}</div>
              <div style={{display:"flex",flexDirection:"column",gap:"0.7rem"}}>
                {items.map(item=>(
                  <a key={item} href="#" style={{color:"rgba(255,255,255,0.5)",textDecoration:"none",fontSize:"0.86rem",transition:"color 0.2s"}}
                    onMouseEnter={e=>e.target.style.color="white"}
                    onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.5)"}
                  >{item}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.05)",paddingTop:"1.75rem",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem"}}>
          <div style={{fontSize:"0.78rem",color:"rgba(255,255,255,0.28)"}}>© 2024 TalentTribe. All rights reserved.</div>
          <div style={{fontSize:"0.78rem",color:"rgba(255,255,255,0.28)"}}>Built with ❤️ in Ibadan, Nigeria</div>
        </div>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function Talenttribe() {
  return (
    <>
      <style>{styles}</style>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Stats />
        <Features />
        <About />
        <Team />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
