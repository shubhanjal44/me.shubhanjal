import React, { useState, useEffect, useRef, useCallback } from "react";
import {
    Github, Linkedin, Twitter, Mail, ExternalLink, Code2, Server,
    Terminal, Layers, ChevronDown, Menu, X, Award, Briefcase,
    MapPin, Phone, Send, ArrowUp, Star, Zap, Globe, Cpu,
    CheckCircle, ArrowRight, Play, Download, ChevronLeft, ChevronRight
} from "lucide-react";

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --cyan:#00f5ff;--cyan-dim:#00c8d4;--bg:#020408;--bg2:#060c14;--bg3:#0a1220;
    --card:#0d1a2a;--border:#1a2d44;--text:#e2e8f0;--muted:#64748b;
    --gold:#ffd700;--green:#00ff88;
    scroll-behavior:smooth;
  }
  html{overflow-x:hidden;}
  body{
    background:var(--bg);color:var(--text);
    font-family:'Space Grotesk',sans-serif;
    overflow-x:hidden;cursor:none;
  }
  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-track{background:var(--bg);}
  ::-webkit-scrollbar-thumb{background:var(--cyan-dim);border-radius:2px;}
  .font-display{font-family:'Syne',sans-serif;}
  .font-mono{font-family:'JetBrains Mono',monospace;}
  /* noise overlay */
  body::before{
    content:'';position:fixed;inset:0;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events:none;z-index:9999;opacity:.4;
  }
  /* cursor */
  .cursor{
    position:fixed;width:10px;height:10px;background:var(--cyan);
    border-radius:50%;pointer-events:none;z-index:99999;
    transform:translate(-50%,-50%);transition:width .2s,height .2s,background .2s;
    box-shadow:0 0 10px var(--cyan),0 0 20px var(--cyan);
  }
  .cursor.expand{width:28px;height:28px;background:transparent;border:2px solid var(--cyan);}
  /* scroll animations */
  .reveal{opacity:0;transform:translateY(40px);transition:opacity .7s ease,transform .7s ease;}
  .reveal.visible{opacity:1;transform:translateY(0);}
  .reveal-left{opacity:0;transform:translateX(-40px);transition:opacity .7s ease,transform .7s ease;}
  .reveal-left.visible{opacity:1;transform:translateX(0);}
  .reveal-right{opacity:0;transform:translateX(40px);transition:opacity .7s ease,transform .7s ease;}
  .reveal-right.visible{opacity:1;transform:translateX(0);}
  /* glow effects */
  .glow-cyan{box-shadow:0 0 20px rgba(0,245,255,.3),0 0 40px rgba(0,245,255,.1);}
  .glow-gold{box-shadow:0 0 20px rgba(255,215,0,.3),0 0 40px rgba(255,215,0,.1);}
  .text-cyan{color:var(--cyan);}
  .text-gold{color:var(--gold);}
  .border-cyan{border-color:var(--cyan);}
  /* hero animations */
  @keyframes float{0%,100%{transform:translateY(0) rotate(0deg);}50%{transform:translateY(-20px) rotate(5deg);}}
  @keyframes float2{0%,100%{transform:translateY(0) rotate(0deg);}50%{transform:translateY(-30px) rotate(-8deg);}}
  @keyframes pulse-ring{0%{transform:scale(1);opacity:.6;}100%{transform:scale(1.6);opacity:0;}}
  @keyframes bounce-arrow{0%,100%{transform:translateY(0);}50%{transform:translateY(8px);}}
  @keyframes draw-line{from{stroke-dashoffset:1000;}to{stroke-dashoffset:0;}}
  @keyframes gradient-x{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}
  @keyframes spin-slow{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
  @keyframes count-in{from{opacity:0;transform:scale(.5);}to{opacity:1;transform:scale(1);}}
  /* hero fade in delays */
  .fade-in-0{animation:fadeSlideUp .8s ease both;}
  .fade-in-1{animation:fadeSlideUp .8s .15s ease both;}
  .fade-in-2{animation:fadeSlideUp .8s .3s ease both;}
  .fade-in-3{animation:fadeSlideUp .8s .45s ease both;}
  .fade-in-4{animation:fadeSlideUp .8s .6s ease both;}
  @keyframes fadeSlideUp{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
  /* gradient text */
  .grad-text{
    background:linear-gradient(135deg,var(--cyan),#a855f7,var(--cyan));
    background-size:200% auto;
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    animation:gradient-x 4s linear infinite;
  }
  /* section divider */
  .sec-divider{height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);}
  /* card hover */
  .proj-card{transition:transform .3s ease,box-shadow .3s ease;}
  .proj-card:hover{transform:translateY(-8px);box-shadow:0 20px 60px rgba(0,245,255,.15);}
  /* progress bar */
  .skill-bar{height:3px;background:var(--border);border-radius:2px;overflow:hidden;}
  .skill-bar-fill{height:100%;background:linear-gradient(90deg,var(--cyan),#a855f7);border-radius:2px;width:0;transition:width 1.2s ease;}
  /* timeline */
  .tl-line{position:absolute;left:50%;top:0;bottom:0;width:2px;background:linear-gradient(180deg,var(--cyan),#a855f7,var(--cyan));transform:translateX(-50%);}
  /* form input float label */
  .float-label{position:relative;}
  .float-label input,.float-label textarea{background:var(--card);border:1px solid var(--border);color:var(--text);padding:20px 16px 8px;width:100%;border-radius:8px;outline:none;font-family:inherit;font-size:14px;transition:border-color .3s;}
  .float-label input:focus,.float-label textarea:focus{border-color:var(--cyan);}
  .float-label label{position:absolute;left:16px;top:14px;color:var(--muted);font-size:14px;transition:all .2s;pointer-events:none;}
  .float-label input:focus+label,.float-label input:not(:placeholder-shown)+label,
  .float-label textarea:focus+label,.float-label textarea:not(:placeholder-shown)+label{top:6px;font-size:11px;color:var(--cyan);}
  /* certificate card */
  .cert-card{background:linear-gradient(135deg,#1a1200,#221a00);border:1px solid #4a3800;border-radius:12px;padding:24px;min-width:300px;position:relative;overflow:hidden;}
  .cert-card::before{content:'';position:absolute;inset:0;border:2px solid transparent;border-radius:12px;background:linear-gradient(135deg,var(--gold),#b8860b) border-box;-webkit-mask:linear-gradient(#fff 0 0) padding-box,linear-gradient(#fff 0 0);-webkit-mask-composite:destination-out;mask-composite:exclude;}
  /* mobile menu */
  @media(max-width:768px){
    .hide-mobile{display:none!important;}
    .tl-line{left:24px;}
  }
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Certificates", "Experience", "Contact"];

const SKILLS = {
    Frontend: [{ n: "React", p: 92 }, { n: "Next.js", p: 88 }, { n: "TypeScript", p: 85 }, { n: "Tailwind CSS", p: 90 }, { n: "Figma", p: 78 }],
    Backend: [{ n: "Node.js", p: 87 }, { n: "Python", p: 82 }, { n: "REST APIs", p: 90 }, { n: "GraphQL", p: 74 }],
    Database: [{ n: "PostgreSQL", p: 83 }, { n: "MongoDB", p: 80 }, { n: "Redis", p: 70 }],
    DevOps: [{ n: "Docker", p: 75 }, { n: "AWS", p: 72 }, { n: "Git", p: 95 }, { n: "CI/CD", p: 78 }],
};

const PROJECTS = [
    { id: 1, name: "NexaCommerce", desc: "Full-stack e-commerce platform with real-time inventory, AI recommendations, and Stripe payments.", tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe"], type: "Web", featured: true, gradient: "linear-gradient(135deg,#0d1a2a,#1a0d2a)", icon: <Globe size={32} /> },
    { id: 2, name: "CodeAtlas AI", desc: "AI-powered code review tool that analyses pull requests and suggests improvements using GPT-4.", tags: ["Python", "FastAPI", "React", "OpenAI"], type: "AI/ML", featured: true, gradient: "linear-gradient(135deg,#0a1a10,#0d1a2a)", icon: <Cpu size={32} /> },
    { id: 3, name: "TaskFlow Mobile", desc: "Cross-platform productivity app with offline sync, smart reminders, and team collaboration.", tags: ["React Native", "Firebase", "TypeScript"], type: "Mobile", gradient: "linear-gradient(135deg,#1a0a0a,#0d1a2a)", icon: <Layers size={32} /> },
    { id: 4, name: "DevMetrics", desc: "Open-source developer analytics dashboard that tracks coding habits, streaks, and productivity.", tags: ["React", "D3.js", "GitHub API", "Node.js"], type: "Open Source", gradient: "linear-gradient(135deg,#0a1220,#1a1220)", icon: <Code2 size={32} /> },
    { id: 5, name: "CloudDeploy CLI", desc: "A zero-config deployment CLI tool for Node.js apps with auto-scaling and health checks.", tags: ["Node.js", "Docker", "AWS", "CLI"], type: "Open Source", gradient: "linear-gradient(135deg,#0d1a0a,#0a1220)", icon: <Terminal size={32} /> },
    { id: 6, name: "HealthSync API", desc: "HIPAA-compliant REST API for healthcare data aggregation with JWT auth and rate limiting.", tags: ["Node.js", "PostgreSQL", "Redis", "Docker"], type: "Web", gradient: "linear-gradient(135deg,#1a100a,#0d1a2a)", icon: <Server size={32} /> },
];

const CERTS = [
    { title: "AWS Certified Solutions Architect", org: "Amazon Web Services", date: "Jan 2024", color: "#ff9900" },
    { title: "Meta Frontend Developer Certificate", org: "Meta (Coursera)", date: "Aug 2023", color: "#0084ff" },
    { title: "Google UX Design Professional", org: "Google (Coursera)", date: "May 2023", color: "#4285f4" },
    { title: "freeCodeCamp Full Stack Developer", org: "freeCodeCamp", date: "Feb 2023", color: "#0a0a23" },
    { title: "Microsoft Azure Fundamentals AZ-900", org: "Microsoft", date: "Nov 2022", color: "#00a4ef" },
    { title: "MongoDB Developer Certification", org: "MongoDB University", date: "Sep 2022", color: "#00ed64" },
];

const EXPERIENCE = [
    { role: "Senior Frontend Engineer", company: "TechVision Labs", duration: "2023 – Present", side: "right", desc: ["Led re-architecture of flagship SaaS dashboard, reducing load time by 60%", "Mentored 4 junior engineers and established code review standards", "Implemented micro-frontend architecture serving 200K+ daily active users"] },
    { role: "Full Stack Developer", company: "InnovateCo", duration: "2022 – 2023", side: "left", desc: ["Built REST APIs handling 5M+ requests/day using Node.js and PostgreSQL", "Developed mobile-responsive React interfaces for B2B clients", "Integrated third-party services: Stripe, Twilio, SendGrid"] },
    { role: "Junior Developer", company: "StartupForge", duration: "2021 – 2022", side: "right", desc: ["Contributed to open-source projects with 2K+ GitHub stars", "Built internal tooling with Python automation saving 10hrs/week", "Collaborated in agile sprints, delivering features on schedule"] },
];

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useInview(ref, threshold = 0.15) {
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [ref, threshold]);
    return vis;
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ active }) {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", h);
        return () => window.removeEventListener("scroll", h);
    }, []);
    const scroll = id => {
        document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
        setOpen(false);
    };
    return (
        <nav style={{
            position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
            background: scrolled ? "rgba(2,4,8,0.85)" : "transparent",
            backdropFilter: scrolled ? "blur(20px)" : "none",
            borderBottom: scrolled ? "1px solid rgba(0,245,255,0.1)" : "none",
            transition: "all .4s ease", padding: "0 24px",
        }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
                {/* Logo */}
                <div className="font-display" style={{ fontSize: 28, fontWeight: 800, cursor: "pointer", letterSpacing: -1 }} onClick={() => scroll("home")}>
                    <span className="grad-text">SJ</span>
                </div>
                {/* Desktop links */}
                <div className="hide-mobile" style={{ display: "flex", gap: 8 }}>
                    {NAV_LINKS.map(l => (
                        <button key={l} onClick={() => scroll(l)} style={{
                            background: "none", border: "none", cursor: "pointer", padding: "8px 14px",
                            color: active === l.toLowerCase() ? "var(--cyan)" : "var(--muted)",
                            fontFamily: "inherit", fontSize: 14, fontWeight: 500,
                            borderRadius: 6, transition: "color .3s",
                            borderBottom: active === l.toLowerCase() ? "2px solid var(--cyan)" : "2px solid transparent",
                        }}>{l}</button>
                    ))}
                </div>
                {/* Mobile toggle */}
                <button onClick={() => setOpen(!open)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "var(--text)" }} className="show-mobile">
                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
            {/* Mobile menu */}
            {open && (
                <div style={{ background: "rgba(6,12,20,0.97)", borderBottom: "1px solid var(--border)", padding: "16px 24px" }}>
                    {NAV_LINKS.map(l => (
                        <button key={l} onClick={() => scroll(l)} style={{
                            display: "block", width: "100%", textAlign: "left", background: "none", border: "none",
                            cursor: "pointer", padding: "12px 0", color: "var(--text)", fontFamily: "inherit",
                            fontSize: 16, fontWeight: 500, borderBottom: "1px solid var(--border)",
                        }}>{l}</button>
                    ))}
                </div>
            )}
        </nav>
    );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
const TYPEWRITER_TEXTS = ["Full Stack Developer", "Problem Solver", "UI/UX Enthusiast", "Open Source Contributor"];

function Hero() {
    const [twIdx, setTwIdx] = useState(0);
    const [twText, setTwText] = useState("");
    const [deleting, setDeleting] = useState(false);
    useEffect(() => {
        const target = TYPEWRITER_TEXTS[twIdx];
        let timeout;
        if (!deleting && twText.length < target.length) {
            timeout = setTimeout(() => setTwText(target.slice(0, twText.length + 1)), 80);
        } else if (!deleting && twText.length === target.length) {
            timeout = setTimeout(() => setDeleting(true), 1800);
        } else if (deleting && twText.length > 0) {
            timeout = setTimeout(() => setTwText(twText.slice(0, -1)), 40);
        } else if (deleting && twText.length === 0) {
            setDeleting(false);
            setTwIdx((twIdx + 1) % TYPEWRITER_TEXTS.length);
        }
        return () => clearTimeout(timeout);
    }, [twText, deleting, twIdx]);

    return (
        <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "0 24px" }}>
            {/* Background shapes */}
            {[
                { w: 400, h: 400, top: "5%", left: "-5%", color: "rgba(0,245,255,0.05)", anim: "float 8s ease-in-out infinite" },
                { w: 300, h: 300, top: "60%", right: "-5%", color: "rgba(168,85,247,0.05)", anim: "float2 10s ease-in-out infinite" },
                { w: 200, h: 200, top: "20%", right: "10%", color: "rgba(0,245,255,0.04)", anim: "float 6s 1s ease-in-out infinite" },
            ].map((s, i) => (
                <div key={i} style={{
                    position: "absolute", width: s.w, height: s.h, top: s.top, left: s.left, right: s.right,
                    borderRadius: "50%", border: `2px solid ${s.color}`, animation: s.anim, pointerEvents: "none"
                }} />
            ))}
            {/* Grid overlay */}
            <div style={{
                position: "absolute", inset: 0,
                backgroundImage: "linear-gradient(rgba(0,245,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,255,0.03) 1px,transparent 1px)",
                backgroundSize: "60px 60px", pointerEvents: "none"
            }} />

            <div style={{ textAlign: "center", maxWidth: 900, position: "relative", zIndex: 1 }}>
                <p className="font-mono fade-in-0" style={{ color: "var(--cyan)", fontSize: 14, letterSpacing: 4, marginBottom: 16, textTransform: "uppercase" }}>// Hello, World!</p>
                <h1 className="font-display fade-in-1" style={{ fontSize: "clamp(42px,7vw,88px)", fontWeight: 800, lineHeight: 1.05, marginBottom: 12, letterSpacing: -2 }}>
                    Shubhanjal<br />
                    <span className="grad-text">Jaiswal</span>
                </h1>
                <div className="fade-in-2" style={{ fontSize: "clamp(20px,3.5vw,38px)", fontWeight: 600, height: 52, marginBottom: 20, fontFamily: "'Syne',sans-serif" }}>
                    <span style={{ color: "var(--text)" }}>{twText}</span>
                    <span style={{ color: "var(--cyan)", animation: "opacity 1s infinite", marginLeft: 2 }}>|</span>
                </div>
                <p className="fade-in-3" style={{ color: "var(--muted)", fontSize: "clamp(15px,2vw,18px)", maxWidth: 540, margin: "0 auto 36px", lineHeight: 1.7 }}>
                    Crafting high-performance digital experiences with clean code, thoughtful design, and an obsession for details.
                </p>

                {/* CTAs */}
                <div className="fade-in-4" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
                    <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} style={{
                        background: "var(--cyan)", color: "#020408", padding: "14px 30px", border: "none", borderRadius: 8,
                        fontFamily: "inherit", fontWeight: 700, fontSize: 15, cursor: "pointer",
                        display: "flex", alignItems: "center", gap: 8, transition: "all .3s",
                        boxShadow: "0 0 30px rgba(0,245,255,0.4)",
                    }} onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 50px rgba(0,245,255,0.7)"}
                        onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 30px rgba(0,245,255,0.4)"}>
                        <Play size={16} /> View My Work
                    </button>
                    <a href="#" style={{
                        background: "transparent", color: "var(--cyan)", padding: "14px 30px", border: "2px solid var(--cyan)",
                        borderRadius: 8, fontFamily: "inherit", fontWeight: 700, fontSize: 15, cursor: "pointer",
                        display: "flex", alignItems: "center", gap: 8, textDecoration: "none",
                        transition: "all .3s",
                    }} onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,245,255,0.08)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(0,245,255,0.3)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.boxShadow = "none"; }}>
                        <Download size={16} /> Download CV
                    </a>
                </div>

                {/* Socials */}
                <div className="fade-in-4" style={{ display: "flex", gap: 16, justifyContent: "center", marginBottom: 64 }}>
                    {[{ Icon: Github, href: "#" }, { Icon: Linkedin, href: "#" }, { Icon: Twitter, href: "#" }, { Icon: Mail, href: "mailto:shubhanjal@example.com" }].map(({ Icon, href }, i) => (
                        <a key={i} href={href} style={{
                            color: "var(--muted)", background: "var(--card)", border: "1px solid var(--border)",
                            width: 44, height: 44, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                            transition: "all .3s", textDecoration: "none",
                        }} onMouseEnter={e => { e.currentTarget.style.color = "var(--cyan)"; e.currentTarget.style.borderColor = "var(--cyan)"; e.currentTarget.style.boxShadow = "0 0 16px rgba(0,245,255,0.3)"; }}
                            onMouseLeave={e => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}>
                            <Icon size={18} />
                        </a>
                    ))}
                </div>

                {/* Scroll arrow */}
                <div style={{ animation: "bounce-arrow 2s infinite", color: "var(--muted)" }}>
                    <ChevronDown size={28} />
                </div>
            </div>
        </section>
    );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function StatCounter({ end, label, suffix = "" }) {
    const [val, setVal] = useState(0);
    const ref = useRef();
    const vis = useInview(ref);
    useEffect(() => {
        if (!vis) return;
        let start = 0;
        const dur = 1500, step = 16;
        const inc = end / (dur / step);
        const t = setInterval(() => {
            start += inc;
            if (start >= end) { setVal(end); clearInterval(t); }
            else setVal(Math.floor(start));
        }, step);
        return () => clearInterval(t);
    }, [vis, end]);
    return (
        <div ref={ref} style={{ textAlign: "center", padding: "24px 16px" }}>
            <div className="font-display grad-text" style={{ fontSize: "clamp(36px,5vw,56px)", fontWeight: 800, lineHeight: 1 }}>
                {val}{suffix}
            </div>
            <div style={{ color: "var(--muted)", fontSize: 14, marginTop: 8, fontWeight: 500 }}>{label}</div>
        </div>
    );
}

function About() {
    const ref = useRef();
    return (
        <section id="about" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <div className="sec-divider" style={{ marginBottom: 80 }} />
            <div ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="reveal">
                {/* Geometric Avatar */}
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative", height: 400 }}>
                    <div style={{ position: "relative", width: 260, height: 260 }}>
                        {/* Outer ring */}
                        <div style={{ position: "absolute", inset: -20, borderRadius: "50%", border: "2px solid rgba(0,245,255,0.2)", animation: "spin-slow 20s linear infinite" }} />
                        <div style={{ position: "absolute", inset: -40, borderRadius: "50%", border: "1px solid rgba(168,85,247,0.15)", animation: "spin-slow 30s linear infinite reverse" }} />
                        {/* Avatar shape */}
                        <div style={{
                            width: "100%", height: "100%", borderRadius: "40% 60% 70% 30%/40% 50% 60% 50%",
                            background: "linear-gradient(135deg,var(--card),#1a2a3a)",
                            border: "2px solid rgba(0,245,255,0.3)",
                            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80
                        }}>
                            👨‍💻
                        </div>
                        {/* Available badge */}
                        <div style={{
                            position: "absolute", bottom: -16, left: "50%", transform: "translateX(-50%)",
                            background: "var(--card)", border: "1px solid var(--border)", borderRadius: 20,
                            padding: "6px 16px", display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap"
                        }}>
                            <span style={{
                                width: 8, height: 8, borderRadius: "50%", background: "var(--green)", display: "inline-block",
                                boxShadow: `0 0 8px var(--green)`, animation: "pulse-ring 1.5s infinite"
                            }} />
                            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--green)" }}>Available for Work</span>
                        </div>
                    </div>
                </div>

                {/* Bio */}
                <div>
                    <p className="font-mono" style={{ color: "var(--cyan)", fontSize: 12, letterSpacing: 3, marginBottom: 12, textTransform: "uppercase" }}>// About Me</p>
                    <h2 className="font-display" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 800, marginBottom: 20, lineHeight: 1.1 }}>
                        Passionate about building<br /><span className="grad-text">meaningful software</span>
                    </h2>
                    <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: 16, fontSize: 15 }}>
                        I'm a full-stack developer with 3+ years of experience crafting scalable web applications and delightful user experiences. I specialize in React ecosystems on the frontend and Node.js/Python on the backend.
                    </p>
                    <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: 15, marginBottom: 28 }}>
                        When I'm not writing code, you'll find me contributing to open-source, exploring design systems, or obsessing over performance metrics. I believe great software is built at the intersection of engineering rigor and creative thinking.
                    </p>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                        {[["React", "Frontend"], ["Node.js", "Backend"], ["AWS", "Cloud"], ["Figma", "Design"]].map(([label, sub]) => (
                            <div key={label} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 16px" }}>
                                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{label}</div>
                                <div style={{ fontSize: 11, color: "var(--muted)" }}>{sub}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div style={{
                display: "grid", gridTemplateColumns: "repeat(3,1fr)", marginTop: 80, background: "var(--card)",
                border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden"
            }}>
                <StatCounter end={50} suffix="+" label="Projects Delivered" />
                <div style={{ borderLeft: "1px solid var(--border)", borderRight: "1px solid var(--border)" }}>
                    <StatCounter end={12} suffix="+" label="Certificates Earned" />
                </div>
                <StatCounter end={3} suffix="+" label="Years Experience" />
            </div>
        </section>
    );
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────
function SkillBar({ pct }) {
    const ref = useRef();
    const vis = useInview(ref);
    return (
        <div ref={ref} className="skill-bar" style={{ marginTop: 8 }}>
            <div className="skill-bar-fill" style={{ width: vis ? `${pct}%` : 0 }} />
        </div>
    );
}

function Skills() {
    const ICONS = { React: "⚛️", ["Next.js"]: "▲", TypeScript: "🔷", ["Tailwind CSS"]: "🌊", Figma: "🎨", ["Node.js"]: "🟢", Python: "🐍", ["REST APIs"]: "🔌", GraphQL: "◉", PostgreSQL: "🐘", MongoDB: "🍃", Redis: "🔴", Docker: "🐳", AWS: "☁️", Git: "🔀", ["CI/CD"]: "⚙️" };
    const LABELS = { 92: "Expert", 90: "Expert", 88: "Advanced", 87: "Advanced", 85: "Advanced", 83: "Advanced", 82: "Advanced", 80: "Proficient", 78: "Proficient", 75: "Proficient", 74: "Proficient", 72: "Familiar", 70: "Familiar", 95: "Expert" };
    const [hoveredSkill, setHoveredSkill] = useState(null);
    return (
        <section id="skills" style={{ padding: "0 24px 100px", background: "var(--bg2)" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div className="sec-divider" />
                <div style={{ textAlign: "center", padding: "80px 0 60px" }}>
                    <p className="font-mono" style={{ color: "var(--cyan)", fontSize: 12, letterSpacing: 3, marginBottom: 12, textTransform: "uppercase" }}>// Technical Skills</p>
                    <h2 className="font-display" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 800 }}>
                        My <span className="grad-text">Expertise</span>
                    </h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
                    {Object.entries(SKILLS).map(([cat, skills]) => (
                        <div key={cat} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, padding: 28, transition: "border-color .3s" }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(0,245,255,0.3)"}
                            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                            <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: "var(--cyan)" }}>{cat}</h3>
                            {skills.map(({ n, p }) => (
                                <div key={n} style={{ marginBottom: 18, position: "relative" }}
                                    onMouseEnter={() => setHoveredSkill(n)} onMouseLeave={() => setHoveredSkill(null)}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <span style={{ fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                                            <span>{ICONS[n] || "•"}</span>{n}
                                        </span>
                                        <span className="font-mono" style={{ fontSize: 11, color: "var(--cyan)" }}>{p}%</span>
                                    </div>
                                    <SkillBar pct={p} />
                                    {hoveredSkill === n && (
                                        <div style={{
                                            position: "absolute", top: -36, left: "50%", transform: "translateX(-50%)",
                                            background: "var(--cyan)", color: "#020408", padding: "4px 10px", borderRadius: 4, fontSize: 11, fontWeight: 700, zIndex: 10, whiteSpace: "nowrap"
                                        }}>
                                            {LABELS[p] || "Proficient"}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const PROJ_FILTERS = ["All", "Web", "Mobile", "AI/ML", "Open Source"];

function Projects() {
    const [filter, setFilter] = useState("All");
    const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.type === filter);
    const [hovered, setHovered] = useState(null);
    return (
        <section id="projects" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <div className="sec-divider" style={{ marginBottom: 80 }} />
            <div style={{ textAlign: "center", marginBottom: 48 }}>
                <p className="font-mono" style={{ color: "var(--cyan)", fontSize: 12, letterSpacing: 3, marginBottom: 12, textTransform: "uppercase" }}>// My Work</p>
                <h2 className="font-display" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 800, marginBottom: 32 }}>
                    Featured <span className="grad-text">Projects</span>
                </h2>
                {/* Filter tabs */}
                <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
                    {PROJ_FILTERS.map(f => (
                        <button key={f} onClick={() => setFilter(f)} style={{
                            padding: "8px 20px", borderRadius: 20, border: "1px solid", fontFamily: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all .3s",
                            background: filter === f ? "var(--cyan)" : "var(--card)",
                            color: filter === f ? "#020408" : "var(--muted)",
                            borderColor: filter === f ? "var(--cyan)" : "var(--border)",
                        }}>{f}</button>
                    ))}
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 24 }}>
                {filtered.map(p => (
                    <div key={p.id} className="proj-card" style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", position: "relative", cursor: "pointer" }}
                        onMouseEnter={() => setHovered(p.id)} onMouseLeave={() => setHovered(null)}>
                        {/* Thumbnail */}
                        <div style={{ height: 200, background: p.gradient, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                            <div style={{ color: "var(--cyan)", opacity: .6 }}>{p.icon}</div>
                            {/* Hover overlay */}
                            <div style={{
                                position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center",
                                opacity: hovered === p.id ? 1 : 0, transition: "opacity .3s", padding: 24
                            }}>
                                <p style={{ color: "var(--text)", fontSize: 13, textAlign: "center", lineHeight: 1.6 }}>{p.desc}</p>
                            </div>
                            {p.featured && (
                                <div style={{ position: "absolute", top: 12, left: 12, background: "var(--cyan)", color: "#020408", padding: "3px 10px", borderRadius: 4, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>
                                    <Star size={10} /> Featured
                                </div>
                            )}
                        </div>
                        {/* Content */}
                        <div style={{ padding: 24 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, fontFamily: "'Syne',sans-serif" }}>{p.name}</h3>
                            <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{p.desc}</p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                                {p.tags.map(t => (
                                    <span key={t} style={{ background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.2)", color: "var(--cyan)", padding: "2px 10px", borderRadius: 4, fontSize: 11, fontWeight: 500 }}>{t}</span>
                                ))}
                            </div>
                            <div style={{ display: "flex", gap: 10 }}>
                                <a href="#" style={{ flex: 1, background: "var(--cyan)", color: "#020408", padding: "9px 0", borderRadius: 6, textAlign: "center", textDecoration: "none", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 5, transition: "opacity .3s" }}
                                    onMouseEnter={e => e.currentTarget.style.opacity = ".85"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                                    <ExternalLink size={13} /> Live Demo
                                </a>
                                <a href="#" style={{ flex: 1, background: "transparent", color: "var(--text)", padding: "9px 0", borderRadius: 6, textAlign: "center", textDecoration: "none", fontSize: 13, fontWeight: 600, border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", gap: 5, transition: "all .3s" }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--cyan)"; e.currentTarget.style.color = "var(--cyan)"; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text)"; }}>
                                    <Github size={13} /> GitHub
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ textAlign: "center", marginTop: 48 }}>
                <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 28px", border: "1px solid var(--border)", borderRadius: 8, color: "var(--muted)", textDecoration: "none", fontWeight: 600, fontSize: 14, transition: "all .3s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--cyan)"; e.currentTarget.style.color = "var(--cyan)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}>
                    <Github size={16} /> View All on GitHub <ArrowRight size={16} />
                </a>
            </div>
        </section>
    );
}

// ─── CERTIFICATES ─────────────────────────────────────────────────────────────
function Certificates() {
    const trackRef = useRef();
    const [pos, setPos] = useState(0);
    const CARD_W = 324;
    const max = CERTS.length * CARD_W - (typeof window !== "undefined" ? Math.min(window.innerWidth - 48, 1200) : 900);

    // drag
    const drag = useRef({ active: false, startX: 0, scrollStart: 0 });
    const onDown = e => { drag.current = { active: true, startX: e.touches ? e.touches[0].clientX : e.clientX, scrollStart: pos }; };
    const onMove = e => {
        if (!drag.current.active) return;
        const x = e.touches ? e.touches[0].clientX : e.clientX;
        const delta = drag.current.startX - x;
        setPos(Math.max(0, Math.min(max, drag.current.scrollStart + delta)));
    };
    const onUp = () => { drag.current.active = false; };
    const shift = d => setPos(p => Math.max(0, Math.min(max, p + d * CARD_W)));

    return (
        <section id="certificates" style={{ padding: "100px 24px", background: "var(--bg2)" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div className="sec-divider" style={{ marginBottom: 80 }} />
                <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
                    <div>
                        <p className="font-mono" style={{ color: "var(--gold)", fontSize: 12, letterSpacing: 3, marginBottom: 12, textTransform: "uppercase" }}>// Achievements</p>
                        <h2 className="font-display" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 800 }}>
                            My <span style={{ color: "var(--gold)" }}>Certificates</span>
                        </h2>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => shift(-1)} style={{ width: 44, height: 44, borderRadius: 8, background: "var(--card)", border: "1px solid var(--border)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .3s" }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--gold)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                            <ChevronLeft size={18} />
                        </button>
                        <button onClick={() => shift(1)} style={{ width: 44, height: 44, borderRadius: 8, background: "var(--card)", border: "1px solid var(--border)", color: "var(--text)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .3s" }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--gold)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                <div style={{ overflow: "hidden", userSelect: "none" }}
                    onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}
                    onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}>
                    <div ref={trackRef} style={{ display: "flex", gap: 24, transition: drag.current.active ? "none" : "transform .4s ease", transform: `translateX(-${pos}px)`, cursor: "grab" }}>
                        {CERTS.map((c, i) => (
                            <div key={i} className="cert-card" style={{ flexShrink: 0, width: 300 }}>
                                {/* Gold seal */}
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                                    <div style={{ width: 48, height: 48, borderRadius: "50%", background: `radial-gradient(circle,${c.color}33,${c.color}11)`, border: `2px solid ${c.color}44`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <Award size={22} color={c.color} />
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 4, background: "rgba(0,255,136,0.1)", border: "1px solid rgba(0,255,136,0.3)", borderRadius: 4, padding: "3px 8px" }}>
                                        <CheckCircle size={12} color="var(--green)" />
                                        <span style={{ fontSize: 10, color: "var(--green)", fontWeight: 600 }}>VERIFIED</span>
                                    </div>
                                </div>
                                <h3 className="font-display" style={{ fontSize: 15, fontWeight: 700, color: "var(--gold)", marginBottom: 8, lineHeight: 1.3 }}>{c.title}</h3>
                                <p style={{ color: "var(--muted)", fontSize: 13, marginBottom: 4 }}>{c.org}</p>
                                <p className="font-mono" style={{ color: "rgba(255,215,0,0.5)", fontSize: 11, marginBottom: 20 }}>{c.date}</p>
                                <a href="#" style={{
                                    display: "flex", alignItems: "center", gap: 6, color: "var(--gold)", textDecoration: "none", fontSize: 12, fontWeight: 600,
                                    transition: "gap .2s"
                                }} onMouseEnter={e => e.currentTarget.style.gap = "10px"} onMouseLeave={e => e.currentTarget.style.gap = "6px"}>
                                    View Certificate <ExternalLink size={12} />
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────
function Experience() {
    return (
        <section id="experience" style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <div className="sec-divider" style={{ marginBottom: 80 }} />
            <div style={{ textAlign: "center", marginBottom: 64 }}>
                <p className="font-mono" style={{ color: "var(--cyan)", fontSize: 12, letterSpacing: 3, marginBottom: 12, textTransform: "uppercase" }}>// Career Path</p>
                <h2 className="font-display" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 800 }}>
                    Work <span className="grad-text">Experience</span>
                </h2>
            </div>

            <div style={{ position: "relative", paddingBottom: 40 }}>
                {/* Center line */}
                <div style={{
                    position: "absolute", left: "50%", top: 0, bottom: 0, width: 2,
                    background: "linear-gradient(180deg,var(--cyan),#a855f7,var(--cyan))",
                    transform: "translateX(-50%)"
                }} />

                {EXPERIENCE.map((exp, i) => (
                    <div key={i} className={`reveal-${exp.side === "right" ? "left" : "right"}`} style={{
                        display: "flex", justifyContent: exp.side === "right" ? "flex-end" : "flex-start",
                        marginBottom: 48, position: "relative",
                    }}>
                        {/* Timeline dot */}
                        <div style={{
                            position: "absolute", left: "50%", top: 20, transform: "translate(-50%,-50%)",
                            width: 16, height: 16, borderRadius: "50%", background: "var(--cyan)",
                            boxShadow: "0 0 16px var(--cyan)", zIndex: 2
                        }} />

                        <div style={{
                            width: "45%", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, padding: 28,
                            marginLeft: exp.side === "right" ? "55%" : 0, transition: "border-color .3s"
                        }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(0,245,255,0.4)"}
                            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
                                <div>
                                    <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, marginBottom: 2 }}>{exp.role}</h3>
                                    <div style={{ color: "var(--cyan)", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                                        <Briefcase size={14} />{exp.company}
                                    </div>
                                </div>
                                <span className="font-mono" style={{
                                    background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.2)",
                                    color: "var(--cyan)", padding: "4px 10px", borderRadius: 4, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap"
                                }}>{exp.duration}</span>
                            </div>
                            <ul style={{ paddingLeft: 0, listStyle: "none" }}>
                                {exp.desc.map((d, j) => (
                                    <li key={j} style={{ display: "flex", gap: 8, marginBottom: 8, color: "var(--muted)", fontSize: 13, lineHeight: 1.6 }}>
                                        <Zap size={14} style={{ color: "var(--cyan)", flexShrink: 0, marginTop: 2 }} />{d}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Name is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
        if (!form.subject.trim()) e.subject = "Subject is required";
        if (form.message.trim().length < 20) e.message = "Message must be at least 20 characters";
        return e;
    };

    const submit = e => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setLoading(true);
        setTimeout(() => { setLoading(false); setDone(true); setForm({ name: "", email: "", subject: "", message: "" }); }, 2000);
    };

    const F = ({ name, label, multi = false }) => (
        <div style={{ marginBottom: 20 }}>
            <div className="float-label" style={{ position: "relative" }}>
                {multi
                    ? <textarea name={name} value={form[name]} placeholder=" " rows={5} onChange={e => setForm({ ...form, [name]: e.target.value })}
                        style={{ background: "var(--card)", border: `1px solid ${errors[name] ? "#ff4444" : "var(--border)"}`, color: "var(--text)", padding: "20px 16px 8px", width: "100%", borderRadius: 8, outline: "none", fontFamily: "inherit", fontSize: 14, resize: "vertical", transition: "border-color .3s" }}
                        onFocus={e => e.target.style.borderColor = errors[name] ? "#ff4444" : "var(--cyan)"}
                        onBlur={e => e.target.style.borderColor = errors[name] ? "#ff4444" : "var(--border)"} />
                    : <input name={name} value={form[name]} placeholder=" " type={name === "email" ? "email" : "text"}
                        onChange={e => setForm({ ...form, [name]: e.target.value })}
                        style={{ background: "var(--card)", border: `1px solid ${errors[name] ? "#ff4444" : "var(--border)"}`, color: "var(--text)", padding: "20px 16px 8px", width: "100%", borderRadius: 8, outline: "none", fontFamily: "inherit", fontSize: 14, transition: "border-color .3s" }}
                        onFocus={e => e.target.style.borderColor = errors[name] ? "#ff4444" : "var(--cyan)"}
                        onBlur={e => e.target.style.borderColor = errors[name] ? "#ff4444" : "var(--border)"} />
                }
                <label style={{ position: "absolute", left: 16, top: 14, color: errors[name] ? "#ff4444" : "var(--muted)", fontSize: 14, transition: "all .2s", pointerEvents: "none", ...(form[name] ? { top: 6, fontSize: 11, color: errors[name] ? "#ff4444" : "var(--cyan)" } : {}) }}>
                    {label}
                </label>
            </div>
            {errors[name] && <p style={{ color: "#ff4444", fontSize: 11, marginTop: 4, paddingLeft: 4 }}>{errors[name]}</p>}
        </div>
    );

    return (
        <section id="contact" style={{ padding: "100px 24px", background: "var(--bg2)", position: "relative", overflow: "hidden" }}>
            {/* Decorative text */}
            <div className="font-display" style={{
                position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                fontSize: "clamp(60px,12vw,140px)", fontWeight: 800, color: "rgba(255,255,255,0.02)", whiteSpace: "nowrap", letterSpacing: -4, pointerEvents: "none", userSelect: "none"
            }}>
                LET'S TALK
            </div>

            <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>
                <div className="sec-divider" style={{ marginBottom: 80 }} />
                <div style={{ textAlign: "center", marginBottom: 64 }}>
                    <p className="font-mono" style={{ color: "var(--cyan)", fontSize: 12, letterSpacing: 3, marginBottom: 12, textTransform: "uppercase" }}>// Get in Touch</p>
                    <h2 className="font-display" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 800 }}>
                        Let's <span className="grad-text">Work Together</span>
                    </h2>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
                    {/* Left */}
                    <div>
                        <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: 40, fontSize: 15 }}>
                            Have a project in mind? I'd love to hear about it. Let's build something together that makes an impact.
                        </p>
                        {[
                            { Icon: Mail, label: "Email", value: "shubhanjal@example.com" },
                            { Icon: MapPin, label: "Location", value: "India — Open to Remote" },
                            { Icon: Phone, label: "Availability", value: "Mon–Fri, 9AM–6PM IST" },
                        ].map(({ Icon, label, value }) => (
                            <div key={label} style={{ display: "flex", gap: 16, marginBottom: 28, alignItems: "flex-start" }}>
                                <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                    <Icon size={18} color="var(--cyan)" />
                                </div>
                                <div>
                                    <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 2 }}>{label}</div>
                                    <div style={{ fontSize: 15, fontWeight: 500 }}>{value}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right — form */}
                    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 20, padding: 36 }}>
                        {done ? (
                            <div style={{ textAlign: "center", padding: "40px 0" }}>
                                <CheckCircle size={56} color="var(--green)" style={{ margin: "0 auto 16px" }} />
                                <h3 className="font-display" style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Message Sent!</h3>
                                <p style={{ color: "var(--muted)" }}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                                <button onClick={() => setDone(false)} style={{ marginTop: 24, background: "var(--cyan)", color: "#020408", padding: "10px 24px", border: "none", borderRadius: 8, fontFamily: "inherit", fontWeight: 700, cursor: "pointer" }}>Send Another</button>
                            </div>
                        ) : (
                            <form onSubmit={submit}>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <F name="name" label="Your Name" />
                                    <F name="email" label="Email Address" />
                                </div>
                                <F name="subject" label="Subject" />
                                <F name="message" label="Your Message" multi />
                                <button type="submit" disabled={loading} style={{
                                    width: "100%", background: "var(--cyan)", color: "#020408", padding: "14px", border: "none",
                                    borderRadius: 8, fontFamily: "inherit", fontWeight: 700, fontSize: 15, cursor: "pointer",
                                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                                    opacity: loading ? 0.8 : 1, transition: "all .3s",
                                    boxShadow: "0 0 20px rgba(0,245,255,0.3)",
                                }}>
                                    {loading ? <span style={{ display: "inline-block", width: 18, height: 18, border: "2px solid #020408", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin-slow .8s linear infinite" }} /> : <Send size={16} />}
                                    {loading ? "Sending..." : "Send Message"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
    const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
    return (
        <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", padding: "48px 24px 32px" }}>
            {/* Gradient line */}
            <div style={{ height: 2, background: "linear-gradient(90deg,transparent,var(--cyan),#a855f7,transparent)", marginBottom: 48, borderRadius: 1 }} />
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24, marginBottom: 32 }}>
                    <div className="font-display grad-text" style={{ fontSize: 28, fontWeight: 800, letterSpacing: -1 }}>SJ</div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {NAV_LINKS.map(l => (
                            <button key={l} onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" })} style={{
                                background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontFamily: "inherit", fontSize: 13, fontWeight: 500,
                                padding: "6px 10px", transition: "color .3s",
                            }} onMouseEnter={e => e.currentTarget.style.color = "var(--cyan)"}
                                onMouseLeave={e => e.currentTarget.style.color = "var(--muted)"}>{l}</button>
                        ))}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                        {[{ Icon: Github }, { Icon: Linkedin }, { Icon: Twitter }, { Icon: Mail }].map(({ Icon }, i) => (
                            <a key={i} href="#" style={{
                                color: "var(--muted)", background: "var(--card)", border: "1px solid var(--border)",
                                width: 36, height: 36, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "all .3s"
                            }}
                                onMouseEnter={e => { e.currentTarget.style.color = "var(--cyan)"; e.currentTarget.style.borderColor = "var(--cyan)"; }}
                                onMouseLeave={e => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}>
                                <Icon size={16} />
                            </a>
                        ))}
                    </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
                    <p style={{ color: "var(--muted)", fontSize: 13 }}>
                        © {new Date().getFullYear()} Shubhanjal Jaiswal. Crafted with ❤️ and lots of ☕
                    </p>
                    <button onClick={scrollTop} style={{
                        background: "var(--card)", border: "1px solid var(--border)", color: "var(--muted)",
                        width: 40, height: 40, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all .3s",
                    }} onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--cyan)"; e.currentTarget.style.color = "var(--cyan)"; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}>
                        <ArrowUp size={16} />
                    </button>
                </div>
            </div>
        </footer>
    );
}

// ─── CUSTOM CURSOR ────────────────────────────────────────────────────────────
function Cursor() {
    const ref = useRef();
    useEffect(() => {
        const move = e => {
            if (ref.current) {
                ref.current.style.left = e.clientX + "px";
                ref.current.style.top = e.clientY + "px";
            }
        };
        const expand = () => ref.current?.classList.add("expand");
        const shrink = () => ref.current?.classList.remove("expand");
        window.addEventListener("mousemove", move);
        document.querySelectorAll("a,button,[role='button']").forEach(el => {
            el.addEventListener("mouseenter", expand);
            el.addEventListener("mouseleave", shrink);
        });
        return () => window.removeEventListener("mousemove", move);
    }, []);
    return <div ref={ref} className="cursor" />;
}

// ─── MAIN PORTFOLIO ───────────────────────────────────────────────────────────
export default function Portfolio() {
    const [activeSection, setActiveSection] = useState("home");

    // Inject global styles
    useEffect(() => {
        const s = document.createElement("style");
        s.textContent = GLOBAL_STYLES;
        document.head.appendChild(s);
        return () => document.head.removeChild(s);
    }, []);

    // Intersection Observer for active nav + reveal animations
    useEffect(() => {
        // Active section tracking
        const sections = NAV_LINKS.map(l => document.getElementById(l.toLowerCase())).filter(Boolean);
        const navObs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
        }, { threshold: 0.3 });
        sections.forEach(s => navObs.observe(s));

        // Reveal animations
        const revealEls = document.querySelectorAll(".reveal,.reveal-left,.reveal-right");
        const revealObs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
        }, { threshold: 0.1 });
        revealEls.forEach(el => revealObs.observe(el));

        return () => { navObs.disconnect(); revealObs.disconnect(); };
    }, []);

    // Mobile nav CSS patch
    useEffect(() => {
        const s = document.createElement("style");
        s.textContent = `@media(max-width:768px){.hide-mobile{display:none!important;}.show-mobile{display:flex!important;}}`;
        document.head.appendChild(s);
        return () => document.head.removeChild(s);
    }, []);

    return (
        <>
            <Cursor />
            <Navbar active={activeSection} />
            <main>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Certificates />
                <Experience />
                <Contact />
            </main>
            <Footer />
        </>
    );
}




