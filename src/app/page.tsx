"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, MotionConfig, useScroll, useSpring, useInView, animate, AnimatePresence } from "framer-motion";

const GH = "https://github.com/jaberDS";
const LI = "https://linkedin.com/in/jaber-boubaker-9197b0314";
const MAIL = "jaber.boubaker@esprit.tn";
const CV = "/cv/Jaber-Boubaker-CV.pdf";
type Media = { src: string; label: string };
const P = "/projects/";

const skills = [
  ["SOC & Threat Detection", ["Wazuh", "Splunk", "Sysmon", "TheHive", "MISP", "Cortex", "Shuffle", "MITRE ATT&CK"]],
  ["DevSecOps", ["GitLab CI/CD", "Docker", "SAST", "SCA", "DAST", "Trivy", "pre-commit", "Secret detection"]],
  ["Network Security", ["TCP/IP", "DNS", "VLAN", "VPN", "IDS/IPS", "pfSense", "OPNsense", "FortiGate", "Wireshark", "Nmap"]],
  ["Application Security", ["JWT", "RBAC", "BCrypt", "REST API", "Burp Suite", "Backend validation"]],
  ["Development", ["Python", "Bash", "PowerShell", "Java", "Spring Boot", "Angular", ".NET", "Symfony", "SQL"]],
  ["Cloud & Infra", ["AWS", "Azure", "Linux", "Windows 11", "VMware", "PostgreSQL", "MySQL"]],
] as const;

const projects: { n: string; tag: string; title: string; need: string; desc: string; sec: string[]; stack: string[]; link: string; media: Media[] }[] = [
  { n: "01", tag: "DevSecOps", title: "SecureShop", need: "Integrate security controls into the whole development lifecycle of an e-commerce app.",
    desc: "E-commerce application (Spring Boot, PostgreSQL, .NET components) containerized with Docker and automated with GitLab CI/CD.",
    sec: ["SAST", "SCA", "DAST", "Secret detection", "Trivy", "pre-commit"], stack: ["Spring Boot", "PostgreSQL", ".NET", "Docker", "GitLab CI/CD"], link: GH,
    media: [{ src: P + "secureshop/architecture-technique.png", label: "Technical architecture" }, { src: P + "secureshop/capture-01.png", label: "Evidence 01" }, { src: P + "secureshop/capture-02.png", label: "Evidence 02" }, { src: P + "secureshop/capture-03.png", label: "Evidence 03" }, { src: P + "secureshop/secureshop-final.jfif", label: "SecureShop final evidence" }] },
  { n: "02", tag: "SOC / SIEM / SOAR", title: "Banking Threat Intelligence", need: "Study detection, analysis and response automation for a banking-style environment.",
    desc: "Design and study of a monitoring environment exploring alert collection, analysis and handling with open-source security tools.",
    sec: ["MITRE ATT&CK", "Alerting", "SOAR automation"], stack: ["Wazuh", "pfSense", "Shuffle", "TheHive", "MISP", "Cortex"], link: GH,
    media: [{ src: P + "banking-threat/banking-threat.png", label: "Architecture / environment" }] },
  { n: "03", tag: "Application Security", title: "SecureOps Platform", need: "Build a web application with authentication and access control done right.",
    desc: "Web application with Angular, Spring Boot and PostgreSQL, with server-side validation and role-based access.",
    sec: ["JWT auth", "RBAC", "BCrypt", "Backend validation"], stack: ["Angular", "Spring Boot", "PostgreSQL"], link: GH + "/secureops-platform",
    media: [{ src: P + "secureops/secureops-demo.mp4", label: "Application demo" }] },
  { n: "04", tag: "Detection & Analysis", title: "Purple Team Lab", need: "Understand attacker techniques and how they appear in Windows telemetry.",
    desc: "Virtualized lab for controlled attack experiments, with Windows event collection and analysis to study detection techniques.",
    sec: ["Attack simulation", "Log analysis", "Detection engineering"], stack: ["Kali Linux", "Windows 11", "VMware", "Sysmon", "Splunk"], link: GH,
    media: [{ src: P + "purple-team/purple-team.jpeg", label: "Lab environment" }] },
];

const exp = [
  { y: "2025 — 2026", org: "ATB", role: "Full-Stack Development Internship", link: GH + "/employee-evaluation",
    pts: ["HR evaluation management app: Spring Boot 3.3.2, Angular 17, MySQL", "N+1 → N+2 → employee workflow", "Secured REST APIs, JWT, 4-role RBAC, dashboards"] },
  { y: "2024 — 2025", org: "TRANSTU", role: "Web Development Internship", link: GH + "/Gestion-de-stock-nettoyage",
    pts: ["Stock management app for cleaning operations", "Built with Symfony 7"] },
];

const certs: [string, string, string][] = [
  ["HCF", "Hedera Certified Foundation", "/certifications/hcf.png"],
  ["HCDA", "Hedera Certified Developer Associate", "/certifications/hcda.png"],
  ["AWS", "Academy Cloud Security Foundations", "/certifications/aws.png"],
  ["CCNA", "Cisco Networking Academy", "/certifications/cisco.png"],
];

const roles = ["Security Engineering", "SOC & Threat Detection", "DevSecOps", "Cloud Security"];
const nav = ["about", "skills", "projects", "experience", "terminal", "contact"];
const isVideo = (s: string) => s.endsWith(".mp4");
const fade = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } } };
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const CSS = `
.jb{--bg:#101a30;--bg2:#17233f;--card:rgba(255,255,255,.07);--ln:rgba(255,255,255,.14);--tx:#e6edfa;--mu:#aab8d4;--cy:#3ee6ff;--rd:#ff2e4d;--hd:#fff;background:var(--bg);color:var(--tx)}
.jb[data-t=light]{--bg:#f3f6fc;--bg2:#e6edf8;--card:rgba(255,255,255,.9);--ln:rgba(15,23,42,.13);--tx:#243044;--mu:#51607a;--cy:#0a8aa8;--rd:#d10f33;--hd:#0a1222}
.jb .card{background:var(--card);border:1px solid var(--ln);border-radius:1.5rem;backdrop-filter:blur(10px);transition:border-color .3s,box-shadow .3s}
.jb .card:hover{border-color:var(--rd);box-shadow:0 20px 60px -20px color-mix(in srgb,var(--rd) 55%,transparent)}
.jb .mu{color:var(--mu)}.jb .hd{color:var(--hd)}.jb .cy{color:var(--cy)}.jb .rd{color:var(--rd)}
.jb .grad{background:linear-gradient(90deg,var(--cy),var(--rd));-webkit-background-clip:text;background-clip:text;color:transparent}
.jb .btn{display:inline-block;border-radius:.9rem;padding:.95rem 1.7rem;font-weight:700;transition:transform .25s,box-shadow .25s}
.jb .btn:hover{transform:translateY(-3px)}
.jb .btn-r{background:var(--rd);color:#fff;box-shadow:0 10px 30px -10px var(--rd)}
.jb .btn-o{border:1px solid var(--ln);color:var(--hd)}.jb .btn-o:hover{border-color:var(--cy)}
.jb .chip{border:1px solid color-mix(in srgb,var(--cy) 35%,transparent);background:color-mix(in srgb,var(--cy) 9%,transparent);color:var(--hd);border-radius:.5rem;padding:.3rem .7rem;font:500 .8rem ui-monospace,monospace}
.jb .grid-bg{background-image:linear-gradient(var(--ln) 1px,transparent 1px),linear-gradient(90deg,var(--ln) 1px,transparent 1px);background-size:60px 60px;opacity:.35;mask-image:radial-gradient(ellipse at top,#000,transparent 75%)}
@keyframes spin{to{transform:rotate(360deg)}}@keyframes flt{50%{transform:translateY(-14px)}}
@keyframes blob{50%{transform:translate(40px,-30px) scale(1.15)}}@keyframes mq{to{transform:translateX(-50%)}}
@keyframes pls{0%{box-shadow:0 0 0 0 var(--rd)}100%{box-shadow:0 0 0 14px transparent}}
.jb .ring{background:conic-gradient(from 0deg,var(--rd),var(--cy),var(--rd));animation:spin 6s linear infinite}
.jb .flt{animation:flt 6s ease-in-out infinite}.jb .blob{animation:blob 12s ease-in-out infinite}
.jb .mq{display:flex;width:max-content;animation:mq 35s linear infinite}
.jb .dot{width:.6rem;height:.6rem;border-radius:99px;background:var(--rd);animation:pls 1.6s infinite}
@media (prefers-reduced-motion:reduce){.jb *{animation:none!important}}
`;

const Reveal = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-70px" }} className={className}>{children}</motion.div>
);
const Head = ({ n, k, t }: { n: string; k: string; t: string }) => (
  <Reveal className="mb-14">
    <p className="rd font-mono text-sm font-bold tracking-[0.35em]">{n} / {k.toUpperCase()}</p>
    <h2 className="hd mt-4 text-5xl font-extrabold tracking-tight md:text-7xl">{t}</h2>
    <div className="mt-5 h-1.5 w-28 rounded-full" style={{ background: "linear-gradient(90deg,var(--rd),var(--cy))" }} />
  </Reveal>
);
const Chip = ({ children }: { children: React.ReactNode }) => <span className="chip">{children}</span>;

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const r = useRef<HTMLSpanElement>(null);
  const inV = useInView(r, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => { if (inV) { const c = animate(0, to, { duration: 1.6, onUpdate: (x) => setV(Math.round(x)) }); return () => c.stop(); } }, [inV, to]);
  return <span ref={r}>{v}{suffix}</span>;
}

function Typer() {
  const [i, setI] = useState(0);
  const [t, setT] = useState("");
  useEffect(() => {
    const w = roles[i % roles.length];
    const done = t === w;
    const id = setTimeout(() => (done ? setI((x) => x + 1) : setT(w.slice(0, t.length + 1))), done ? 1400 : 70);
    if (done) setTimeout(() => setT(""), 1380);
    return () => clearTimeout(id);
  }, [t, i]);
  return <span>{t}<span className="rd">|</span></span>;
}

function Lightbox({ items, start, onClose }: { items: Media[]; start: number; onClose: () => void }) {
  const [i, setI] = useState(start);
  const go = useCallback((d: number) => setI((x) => (x + d + items.length) % items.length), [items.length]);
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", h); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [go, onClose]);
  const m = items[i];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={m.label}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4" onClick={onClose}>
      <button onClick={onClose} aria-label="Close" className="absolute right-5 top-5 rounded-full border border-white/30 px-4 py-1 text-2xl text-white">×</button>
      <div className="max-h-[80vh] max-w-6xl" onClick={(e) => e.stopPropagation()}>
        {isVideo(m.src) ? <video key={m.src} src={m.src} controls autoPlay className="max-h-[80vh] rounded-2xl" />
          // eslint-disable-next-line @next/next/no-img-element
          : <img key={m.src} src={m.src} alt={m.label} className="max-h-[80vh] rounded-2xl object-contain" />}
      </div>
      <p className="mt-4 font-mono text-sm text-slate-300" onClick={(e) => e.stopPropagation()}>{m.label} · {i + 1}/{items.length}</p>
      {items.length > 1 && (
        <div className="mt-3 flex gap-3" onClick={(e) => e.stopPropagation()}>
          <button onClick={() => go(-1)} className="rounded-lg border border-white/30 px-5 py-2 text-white">← Prev</button>
          <button onClick={() => go(1)} className="rounded-lg border border-white/30 px-5 py-2 text-white">Next →</button>
        </div>)}
    </motion.div>
  );
}

function Terminal() {
  const [lines, setLines] = useState<string[]>(["Type 'help' to list commands."]);
  const [v, setV] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [lines]);
  const run = (c: string) => {
    const cmd = c.trim().toLowerCase();
    const out: Record<string, string[]> = {
      help: ["help · whoami · skills · projects · contact · clear"],
      whoami: ["Jaber Boubaker — Cybersecurity engineering student @ ESPRIT", "Seeking a 6-month PFE internship from January 2027 (Ariana, Tunisia)"],
      skills: skills.map(([k, l]) => `${k}: ${l.join(", ")}`),
      projects: projects.map((p) => `${p.n} ${p.title} — ${p.tag}`),
      contact: [MAIL, "+216 94 452 202"],
    };
    if (cmd === "clear") return setLines([]);
    setLines((l) => [...l, `$ ${c}`, ...(cmd ? out[cmd] ?? [`command not found: ${cmd}`] : [])]);
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070d1a] shadow-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500" /><span className="h-3 w-3 rounded-full bg-yellow-500" /><span className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-3 font-mono text-xs text-slate-400">portfolio-shell (simulated)</span>
      </div>
      <div ref={box} className="h-72 overflow-y-auto p-5 font-mono text-base text-slate-200" onClick={() => document.getElementById("tin")?.focus()}>
        {lines.map((l, i) => <div key={i} className={l.startsWith("$") ? "text-cyan-300" : ""}>{l}</div>)}
        <form onSubmit={(e) => { e.preventDefault(); run(v); setV(""); }} className="flex gap-2">
          <span className="text-red-400">$</span>
          <input id="tin" value={v} onChange={(e) => setV(e.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck={false} className="flex-1 bg-transparent text-white outline-none" />
        </form>
      </div>
    </div>
  );
}

export default function Page() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [box, setBox] = useState<{ items: Media[]; start: number } | null>(null);
  const [top, setTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach((n) => { const el = document.getElementById(n); if (el) io.observe(el); });
    const sc = () => setTop(window.scrollY > 700);
    window.addEventListener("scroll", sc, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", sc); };
  }, []);
  const close = useCallback(() => setBox(null), []);
  const tech = skills.flatMap(([, l]) => l).slice(0, 30);

  return (
    <MotionConfig reducedMotion="user">
      <style>{CSS}</style>
      <main className="jb relative min-h-screen scroll-smooth overflow-x-hidden antialiased" data-t={theme}>
        <div className="grid-bg pointer-events-none fixed inset-0" />
        <motion.div style={{ scaleX: bar, background: "linear-gradient(90deg,var(--rd),var(--cy))" }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left" />

        <header className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl" style={{ borderColor: "var(--ln)", background: "color-mix(in srgb,var(--bg) 82%,transparent)" }}>
          <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-6" aria-label="Main">
            <a href="#top" className="hd font-mono text-lg font-black tracking-widest">JB<span className="rd">.</span>SEC</a>
            <ul className="hidden gap-9 md:flex">
              {nav.map((n) => (<li key={n}><a href={`#${n}`} className="text-base font-semibold capitalize transition hover:text-[color:var(--rd)]" style={{ color: active === n ? "var(--rd)" : "var(--mu)" }}>{n}</a></li>))}
            </ul>
            <div className="flex items-center gap-3">
              <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme" className="btn-o btn !px-4 !py-2 text-lg">{theme === "dark" ? "☀" : "☾"}</button>
              <a href={CV} download className="btn btn-r hidden !px-5 !py-2 text-sm md:block">Download CV</a>
              <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="hd text-2xl md:hidden">{open ? "✕" : "☰"}</button>
            </div>
          </nav>
          {open && (<ul className="space-y-1 px-6 py-4 md:hidden" style={{ background: "var(--bg)" }}>
            {[...nav, "cv"].map((n) => (<li key={n}><a href={n === "cv" ? CV : `#${n}`} onClick={() => setOpen(false)} className="hd block py-2 text-lg capitalize">{n === "cv" ? "Download CV" : n}</a></li>))}</ul>)}
        </header>

        {/* HERO */}
        <section id="top" className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-40 lg:grid-cols-[1.15fr_1fr]">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.span variants={fade} className="card inline-flex items-center gap-3 !rounded-full px-5 py-2 font-mono text-sm font-bold"><span className="dot" /> OPEN TO PFE · JANUARY 2027</motion.span>
            <motion.h1 variants={fade} className="hd mt-8 text-7xl font-black leading-[0.95] tracking-tight md:text-[8.5rem]">Jaber<br /><span className="grad">Boubaker.</span></motion.h1>
            <motion.p variants={fade} className="hd mt-6 text-2xl font-bold md:text-4xl"><span className="rd">&gt;</span> <Typer /></motion.p>
            <motion.p variants={fade} className="mu mt-6 max-w-2xl text-xl leading-relaxed md:text-2xl">Cybersecurity engineering student building secure systems, detecting threats and strengthening digital infrastructures.</motion.p>
            <motion.div variants={fade} className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="btn btn-r text-lg">Explore Projects →</a>
              <a href={CV} download className="btn btn-o text-lg">Download CV</a>
              <a href={GH} target="_blank" rel="noopener noreferrer" className="btn btn-o text-lg">GitHub ↗</a>
              <a href={LI} target="_blank" rel="noopener noreferrer" className="btn btn-o text-lg">LinkedIn ↗</a>
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="flt relative mx-auto w-full max-w-[30rem]">
            <div className="ring absolute -inset-2 rounded-[2.2rem] blur-[2px]" />
            <div className="absolute -inset-10 -z-10 rounded-full opacity-40 blur-3xl" style={{ background: "var(--rd)" }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/profile.jpg" alt="Portrait of Jaber Boubaker" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover" />
            <div className="card absolute -bottom-6 -left-4 px-5 py-3 font-mono text-sm md:-left-10"><span className="rd font-bold">● LIVE</span> <span className="hd">SOC · DevSecOps · Cloud</span></div>
          </motion.div>
        </section>

        <div className="overflow-hidden border-y py-5" style={{ borderColor: "var(--ln)", background: "var(--bg2)" }} aria-hidden>
          <div className="mq">{[...tech, ...tech].map((s, i) => (<span key={i} className="hd mx-7 font-mono text-lg font-bold uppercase tracking-widest">{s} <span className="rd">◆</span></span>))}</div>
        </div>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-7xl px-6 py-28">
          <Head n="01" k="About" t="Security by design." />
          <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
            <Reveal className="card p-8 md:p-12">
              <p className="rd font-mono text-sm font-bold tracking-[0.3em]">WHO I AM</p>
              <p className="hd mt-5 text-3xl font-extrabold leading-tight md:text-5xl">Cybersecurity engineering student who builds security into the architecture.</p>
              <p className="mu mt-7 text-xl leading-relaxed">I study at ESPRIT (engineering degree expected 2027) and combine software development, application security, SOC/SIEM monitoring and automation.</p>
              <p className="mu mt-4 text-xl leading-relaxed">My projects treat security as part of the design from the start, not as a feature added at the end.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["SOC & Detection", "DevSecOps", "Cloud Security", "Application Security"].map((s) => (
                  <span key={s} className="rounded-full border px-5 py-2 text-base font-bold hd" style={{ borderColor: "var(--rd)" }}>{s}</span>
                ))}
              </div>
            </Reveal>

            <Reveal className="card p-8 md:p-10">
              <p className="rd font-mono text-sm font-bold tracking-[0.3em]">PROFILE</p>
              <dl className="mt-6 divide-y" style={{ borderColor: "var(--ln)" }}>
                {[
                  ["Education", "ESPRIT — Engineering cycle in Cybersecurity (2026–2027)"],
                  ["Location", "Ariana, Tunisia"],
                  ["Goal", "6-month PFE internship, starting January 2027"],
                  ["Preparing", "FortiGate · ISO/IEC 27001 & 27002"],
                ].map(([k, v]) => (
                  <div key={k} className="py-4" style={{ borderColor: "var(--ln)" }}>
                    <dt className="cy font-mono text-sm font-bold uppercase tracking-widest">{k}</dt>
                    <dd className="hd mt-1 text-xl font-semibold leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[[4, "Security projects", "SecureShop · SOC · AppSec · Lab"], [2, "Internships", "ATB · TRANSTU"], [4, "Certifications & trainings", "Hedera · AWS · Cisco"], [3, "Languages", "Arabic · French · English"]].map(([n, l, s]) => (
              <motion.div variants={fade} key={String(l)} className="card p-6 text-center md:p-8">
                <p className="grad text-6xl font-black md:text-7xl"><Count to={n as number} /></p>
                <p className="hd mt-3 text-lg font-bold">{l}</p>
                <p className="mu mt-1 text-sm">{s}</p>
              </motion.div>
            ))}
          </motion.div>

          <Reveal className="card mt-8 p-8 md:p-10">
            <p className="rd font-mono text-sm font-bold tracking-[0.3em]">LANGUAGES</p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {[["Arabic", "Native", 100], ["French", "B2", 72], ["English", "B2", 72]].map(([k, lvl, pct]) => (
                <div key={String(k)}>
                  <div className="flex items-baseline justify-between"><span className="hd text-2xl font-extrabold">{k}</span><span className="cy font-mono text-base font-bold">{lvl}</span></div>
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full" style={{ background: "var(--ln)" }}>
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }} className="h-full rounded-full" style={{ background: "linear-gradient(90deg,var(--rd),var(--cy))" }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-7xl px-6 py-28">
          <Head n="02" k="Capabilities" t="Security stack." />
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map(([t, l], i) => (
              <motion.div variants={fade} whileHover={{ y: -8 }} key={t} className="card h-full p-8">
                <p className="rd font-mono text-sm font-bold">0{i + 1}</p>
                <h3 className="hd mb-5 mt-2 text-2xl font-bold">{t}</h3>
                <div className="flex flex-wrap gap-2">{l.map((s) => <Chip key={s}>{s}</Chip>)}</div>
              </motion.div>))}
          </motion.div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-7xl px-6 py-28">
          <Head n="03" k="Selected work" t="Projects built to secure." />
          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((p) => {
              const m = p.media[0];
              return (
                <Reveal key={p.n}>
                  <motion.article whileHover={{ y: -10 }} className="card group flex h-full flex-col overflow-hidden">
                    <button onClick={() => setBox({ items: p.media, start: 0 })} aria-label={`Open evidence for ${p.title}`} className="relative block aspect-video w-full overflow-hidden bg-black">
                      {isVideo(m.src) ? <video src={m.src} muted preload="metadata" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                        // eslint-disable-next-line @next/next/no-img-element
                        : <img src={m.src} alt={`${p.title} — ${m.label}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />}
                      <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <span className="absolute bottom-4 right-4 rounded-full px-4 py-1.5 font-mono text-xs font-bold text-white" style={{ background: "var(--rd)" }}>
                        {isVideo(m.src) ? "▶ WATCH DEMO" : `${p.media.length} EVIDENCE${p.media.length > 1 ? "S" : ""} · VIEW`}</span>
                    </button>
                    <div className="flex flex-1 flex-col p-8">
                      <div className="flex justify-between font-mono text-sm font-bold"><span className="rd">{p.n}</span><span className="mu">{p.tag.toUpperCase()}</span></div>
                      <h3 className="hd mt-3 text-3xl font-extrabold md:text-4xl">{p.title}</h3>
                      <p className="cy mt-3 text-base font-semibold">{p.need}</p>
                      <p className="mu mt-3 text-lg leading-relaxed">{p.desc}</p>
                      <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
                      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-base font-semibold"><li className="rd">SECURITY:</li>{p.sec.map((s) => <li key={s} className="hd">+ {s}</li>)}</ul>
                      <div className="mt-auto flex items-center justify-between pt-7 text-base font-bold">
                        <button onClick={() => setBox({ items: p.media, start: 0 })} className="hd hover:text-[color:var(--rd)]">Open evidence</button>
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="rd">Repository ↗</a>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>);
            })}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mx-auto max-w-7xl px-6 py-28">
          <Head n="04" k="Experience" t="Engineering journey." />
          <div className="space-y-6 border-l-2 pl-8 md:pl-12" style={{ borderColor: "var(--rd)" }}>
            {exp.map((e) => (
              <Reveal key={e.org}>
                <div className="card relative p-8">
                  <span className="dot absolute -left-[2.75rem] top-10 md:-left-[3.75rem]" />
                  <p className="rd font-mono text-base font-bold">{e.y}</p>
                  <h3 className="hd mt-2 text-3xl font-extrabold">{e.org} <span className="mu text-2xl font-medium">— {e.role}</span></h3>
                  <ul className="mu mt-4 list-disc space-y-2 pl-6 text-lg">{e.pts.map((x) => <li key={x}>{x}</li>)}</ul>
                  <a href={e.link} target="_blank" rel="noopener noreferrer" className="cy mt-5 inline-block text-base font-bold">GitHub ↗</a>
                </div>
              </Reveal>))}
          </div>
          <Reveal className="mt-20">
            <h3 className="hd mb-8 text-4xl font-extrabold">Certifications & training</h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {certs.map(([a, b, img]) => (
                <motion.button whileHover={{ y: -8 }} key={a} onClick={() => setBox({ items: [{ src: img, label: b }], start: 0 })} className="card overflow-hidden text-left">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`${b} certificate`} loading="lazy" onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")} className="aspect-[4/3] w-full bg-black/20 object-cover" />
                  <div className="p-5"><p className="hd text-2xl font-extrabold"><span className="rd">◆</span> {a}</p><p className="mu mt-1 text-base">{b}</p></div>
                </motion.button>))}
            </div>
            <p className="mu mt-5 text-base font-semibold">In preparation: FortiGate · ISO/IEC 27001 & 27002</p>
          </Reveal>
        </section>

        <section id="terminal" className="mx-auto max-w-4xl px-6 py-28">
          <Head n="05" k="Interactive" t="Try the terminal." />
          <Reveal><Terminal /></Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-7xl px-6 py-28">
          <Reveal className="card relative overflow-hidden p-10 md:p-20" >
            <div className="blob absolute -right-20 -top-20 h-80 w-80 rounded-full opacity-30 blur-3xl" style={{ background: "var(--rd)" }} />
            <p className="rd relative font-mono text-sm font-bold tracking-[0.35em]">06 / LET&apos;S CONNECT</p>
            <h2 className="hd relative mt-4 text-6xl font-black leading-none md:text-9xl">Build something <span className="grad">secure.</span></h2>
            <p className="mu relative mt-8 max-w-3xl text-xl md:text-2xl">I am looking for a 6-month PFE internship starting January 2027 in cybersecurity, SOC, DevSecOps, Cloud Security or Security Engineering.</p>
            <div className="relative mt-10 flex flex-wrap gap-4">
              <a href={`mailto:${MAIL}`} className="btn btn-r text-lg md:text-xl">{MAIL}</a>
              <a href="tel:+21694452202" className="btn btn-o text-lg md:text-xl">+216 94 452 202</a>
              <a href={CV} download className="btn btn-o text-lg md:text-xl">Download CV</a>
              <a href={LI} target="_blank" rel="noopener noreferrer" className="btn btn-o text-lg md:text-xl">LinkedIn ↗</a>
            </div>
          </Reveal>
        </section>

        <footer className="mu border-t py-10 text-center font-mono text-sm" style={{ borderColor: "var(--ln)" }}>
          <div className="mb-3 flex justify-center gap-8 font-bold">
            <a href={GH} target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--rd)]">GitHub</a>
            <a href={LI} target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--rd)]">LinkedIn</a>
          </div>
          © 2026 JABER BOUBAKER · ARIANA, TUNISIA
        </footer>

        {top && <a href="#top" aria-label="Back to top" className="btn btn-r fixed bottom-6 right-6 z-40 !rounded-full !px-5 !py-3">↑</a>}
        <AnimatePresence>{box && <Lightbox items={box.items} start={box.start} onClose={close} />}</AnimatePresence>
      </main>
    </MotionConfig>
  );
}
