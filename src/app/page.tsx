"use client";
import { useState, useRef, useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";

const GH = "https://github.com/jaberDS";
const LI = "https://linkedin.com/in/jaber-boubaker-9197b0314";
const MAIL = "jaber.boubaker@esprit.tn";
const CV = "/cv/Jaber-Boubaker-CV.pdf";

const skills = [
  ["SOC & Threat Detection", ["Wazuh", "Splunk", "Sysmon", "TheHive", "MISP", "Cortex", "Shuffle", "MITRE ATT&CK"]],
  ["DevSecOps", ["GitLab CI/CD", "Docker", "SAST", "SCA", "DAST", "Trivy", "pre-commit", "Secret detection"]],
  ["Network Security", ["TCP/IP", "DNS", "VLAN", "VPN", "IDS/IPS", "pfSense", "OPNsense", "FortiGate", "Wireshark", "Nmap"]],
  ["Application Security", ["JWT", "RBAC", "BCrypt", "REST API", "Burp Suite", "Backend validation"]],
  ["Development", ["Python", "Bash", "PowerShell", "Java", "Spring Boot", "Angular", ".NET", "Symfony", "SQL"]],
  ["Cloud & Infra", ["AWS", "Azure", "Linux", "Windows 11", "VMware", "PostgreSQL", "MySQL"]],
] as const;

const projects = [
  {
    n: "01", tag: "DevSecOps", title: "SecureShop",
    need: "Integrate security controls into the whole development lifecycle of an e-commerce app.",
    desc: "E-commerce application (Spring Boot, PostgreSQL, .NET components) containerized with Docker and automated with GitLab CI/CD.",
    sec: ["SAST", "SCA", "DAST", "Secret detection", "Trivy image scan", "pre-commit"],
    stack: ["Spring Boot", "PostgreSQL", ".NET", "Docker", "GitLab CI/CD"], link: GH,
  },
  {
    n: "02", tag: "SOC / SIEM / SOAR", title: "Banking Threat Intelligence",
    need: "Study detection, analysis and response automation for a banking-style environment.",
    desc: "Design and study of a monitoring environment exploring alert collection, analysis and handling with open-source security tools.",
    sec: ["MITRE ATT&CK scenarios", "Alerting", "SOAR automation"],
    stack: ["Wazuh", "pfSense", "Shuffle", "TheHive", "MISP", "Cortex"], link: GH,
  },
  {
    n: "03", tag: "Application Security", title: "SecureOps Platform",
    need: "Build a web application with authentication and access control done right.",
    desc: "Web application with Angular, Spring Boot and PostgreSQL, with server-side validation and role-based access.",
    sec: ["JWT auth", "RBAC", "BCrypt hashing", "Backend validation"],
    stack: ["Angular", "Spring Boot", "PostgreSQL"], link: GH + "/secureops-platform",
  },
  {
    n: "04", tag: "Detection & Analysis", title: "Purple Team Lab",
    need: "Understand attacker techniques and how they appear in Windows telemetry.",
    desc: "Virtualized lab for controlled attack experiments, with Windows event collection and analysis to study detection techniques.",
    sec: ["Attack simulation", "Log analysis", "Detection engineering"],
    stack: ["Kali Linux", "Windows 11", "VMware", "Sysmon", "Splunk"], link: GH,
  },
];

const exp = [
  { y: "2025 â€” 2026", org: "ATB", role: "Full-Stack Development Internship", link: GH + "/employee-evaluation",
    pts: ["HR evaluation management app: Spring Boot 3.3.2, Angular 17, MySQL", "N+1 â†’ N+2 â†’ employee workflow", "Secured REST APIs, JWT, 4-role RBAC, dashboards"] },
  { y: "2024 â€” 2025", org: "TRANSTU", role: "Web Development Internship", link: GH + "/Gestion-de-stock-nettoyage",
    pts: ["Stock management app for cleaning operations", "Built with Symfony 7"] },
];

const certs = [
  ["HCF", "Hedera Certified Foundation"], ["HCDA", "Hedera Certified Developer Associate"],
  ["AWS", "Academy Cloud Security Foundations"], ["CCNA", "Cisco Networking Academy"],
];

const nav = ["about", "skills", "projects", "experience", "terminal", "contact"];

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const Reveal = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className={className}>{children}</motion.div>
);
const Head = ({ n, k, t }: { n: string; k: string; t: string }) => (
  <Reveal className="mb-12">
    <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">{n} / {k.toUpperCase()}</p>
    <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">{t}</h2>
  </Reveal>
);
const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="rounded-md border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-1 font-mono text-xs text-cyan-100/90">{children}</span>
);

function Terminal() {
  const [lines, setLines] = useState<string[]>(["Type 'help' to list commands."]);
  const [v, setV] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [lines]);
  const run = (c: string) => {
    const cmd = c.trim().toLowerCase();
    const out: Record<string, string[]> = {
      help: ["help Â· whoami Â· skills Â· projects Â· contact Â· clear"],
      whoami: ["Jaber Boubaker â€” Cybersecurity engineering student @ ESPRIT", "Seeking a 6-month PFE internship from January 2027 (Ariana, Tunisia)"],
      skills: skills.map(([k, l]) => `${k}: ${l.join(", ")}`),
      projects: projects.map((p) => `${p.n} ${p.title} â€” ${p.tag}`),
      contact: [MAIL, "+216 94 452 202"],
    };
    if (cmd === "clear") return setLines([]);
    setLines((l) => [...l, `$ ${c}`, ...(cmd ? out[cmd] ?? [`command not found: ${cmd}`] : [])]);
  };
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050a14] shadow-2xl shadow-cyan-500/5">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500/70" /><span className="h-3 w-3 rounded-full bg-yellow-500/70" /><span className="h-3 w-3 rounded-full bg-green-500/70" />
        <span className="ml-3 font-mono text-xs text-slate-400">portfolio-shell (simulated)</span>
      </div>
      <div className="h-64 overflow-y-auto p-4 font-mono text-sm text-slate-300" onClick={() => document.getElementById("tin")?.focus()}>
        {lines.map((l, i) => <div key={i} className={l.startsWith("$") ? "text-cyan-300" : ""}>{l}</div>)}
        <form onSubmit={(e) => { e.preventDefault(); run(v); setV(""); }} className="flex gap-2">
          <span className="text-cyan-400">$</span>
          <input id="tin" value={v} onChange={(e) => setV(e.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck={false}
            className="flex-1 bg-transparent text-white outline-none" />
        </form>
        <div ref={end} />
      </div>
    </div>
  );
}

export default function Page() {
  const [open, setOpen] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen scroll-smooth bg-[#060b17] text-slate-300 antialiased selection:bg-cyan-400/30"
        style={{ backgroundImage: "linear-gradient(rgba(34,211,238,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,.04) 1px,transparent 1px)", backgroundSize: "56px 56px" }}>
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,.12),transparent_60%)]" />

        {/* NAV */}
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#060b17]/80 backdrop-blur-xl">
          <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Main">
            <a href="#top" className="font-mono text-sm font-bold tracking-widest text-white">JB<span className="text-cyan-400">.</span>SEC</a>
            <ul className="hidden gap-8 md:flex">
              {nav.map((n) => (
                <li key={n}><a href={`#${n}`} className="text-sm capitalize text-slate-400 transition hover:text-cyan-300 focus-visible:text-cyan-300 focus-visible:outline-none">{n}</a></li>
              ))}
            </ul>
            <a href={CV} download className="hidden rounded-lg border border-cyan-400/40 px-4 py-2 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400/10 md:block">Download CV</a>
            <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="text-white md:hidden">{open ? "âœ•" : "â˜°"}</button>
          </nav>
          {open && (
            <ul className="space-y-1 border-t border-white/5 bg-[#060b17] px-6 py-4 md:hidden">
              {[...nav, "cv"].map((n) => (
                <li key={n}><a href={n === "cv" ? CV : `#${n}`} onClick={() => setOpen(false)} className="block py-2 capitalize text-slate-300">{n === "cv" ? "Download CV" : n}</a></li>
              ))}
            </ul>
          )}
        </header>

        {/* HERO */}
        <section id="top" className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-36 md:grid-cols-[1.3fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> AVAILABLE Â· PFE JANUARY 2027
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl">
              Jaber<br /><span className="bg-gradient-to-r from-cyan-300 to-sky-500 bg-clip-text text-transparent">Boubaker.</span>
            </h1>
            <p className="mt-4 font-mono text-sm tracking-widest text-cyan-400">CYBERSECURITY ENGINEER</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
              Cybersecurity engineering student passionate about building secure systems, detecting threats and strengthening digital infrastructures â€” Security Engineering, SOC, DevSecOps and Cloud Security.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#060b17] transition hover:-translate-y-0.5 hover:bg-cyan-300">Explore Projects â†’</a>
              <a href={CV} download className="rounded-lg border border-white/15 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-400/50">Download CV</a>
              <a href={GH} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/15 px-6 py-3 text-white transition hover:border-cyan-400/50">GitHub â†—</a>
              <a href={LI} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white/15 px-6 py-3 text-white transition hover:border-cyan-400/50">LinkedIn â†—</a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-4">
            <div className="relative mx-auto w-60 md:w-full md:max-w-[17rem]">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyan-400/50 to-transparent blur-md" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/profile.jpg" alt="Portrait of Jaber Boubaker" className="relative aspect-[4/5] w-full rounded-2xl border border-white/10 object-cover" />
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs backdrop-blur">
              <p className="mb-3 text-slate-500">SECURITY_PANEL / STATUS</p>
              {[["SOC / SIEM", "Wazuh Â· Splunk"], ["DEVSECOPS", "CI/CD Â· SAST Â· DAST"], ["CLOUD", "AWS Â· Azure"]].map(([a, b]) => (
                <div key={a} className="flex justify-between border-t border-white/5 py-2"><span className="text-white">{a}</span><span className="text-slate-400">{b} <span className="text-emerald-400">â—</span></span></div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-24">
          <Head n="01" k="About" t="Security by design." />
          <Reveal className="grid gap-10 md:grid-cols-[2fr_1fr]">
            <div className="space-y-5 text-lg leading-relaxed">
              <p className="text-xl text-white">I build solutions where security is not a feature added at the end, but part of the architecture.</p>
              <p>Cybersecurity engineering student at ESPRIT (engineering degree expected 2027). My background combines software development, application security, SOC/SIEM monitoring and automation, with a focus on infrastructure security, threat detection, Cloud Security and DevSecOps.</p>
              <p>Languages: Arabic (native) Â· French (B2) Â· English (B2). Based in Ariana, Tunisia. Currently preparing FortiGate and ISO/IEC 27001/27002.</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {[["SOC", "Detection"], ["DevSecOps", "Security pipelines"], ["Cloud", "Infrastructure"]].map(([a, b]) => (
                <div key={a} className="rounded-xl border border-white/10 bg-white/[0.03] p-5"><p className="text-xl font-bold text-white">{a}</p><p className="font-mono text-xs text-cyan-400">{b}</p></div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
          <Head n="02" k="Capabilities" t="Security stack." />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map(([t, l], i) => (
              <Reveal key={t}>
                <div className="h-full rounded-xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-cyan-400/40">
                  <p className="font-mono text-xs text-cyan-400">0{i + 1}</p>
                  <h3 className="mb-4 mt-1 text-lg font-semibold text-white">{t}</h3>
                  <div className="flex flex-wrap gap-2">{l.map((s) => <Chip key={s}>{s}</Chip>)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
          <Head n="03" k="Selected work" t="Projects built to secure." />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <Reveal key={p.n}>
                <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-7 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-500/10">
                  <div className="flex justify-between font-mono text-xs"><span className="text-cyan-400">{p.n}</span><span className="text-slate-500">{p.tag.toUpperCase()}</span></div>
                  <h3 className="mt-3 text-2xl font-bold text-white">{p.title}</h3>
                  <p className="mt-3 text-sm italic text-slate-400">Goal: {p.need}</p>
                  <p className="mt-3 text-sm leading-relaxed">{p.desc}</p>
                  <p className="mb-2 mt-5 font-mono text-xs text-slate-500">STACK</p>
                  <div className="flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
                  <p className="mb-2 mt-5 font-mono text-xs text-slate-500">SECURITY CONTROLS</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-emerald-300/90">{p.sec.map((s) => <li key={s}>+ {s}</li>)}</ul>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-auto pt-6 text-sm font-semibold text-cyan-300 transition group-hover:translate-x-1">View repository â†—</a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
          <Head n="04" k="Experience" t="Engineering journey." />
          <div className="space-y-5 border-l border-cyan-400/30 pl-8">
            {exp.map((e) => (
              <Reveal key={e.org}>
                <div className="relative rounded-xl border border-white/10 bg-white/[0.03] p-6">
                  <span className="absolute -left-[2.45rem] top-8 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
                  <p className="font-mono text-xs text-cyan-400">{e.y}</p>
                  <h3 className="mt-1 text-xl font-bold text-white">{e.org} <span className="font-normal text-slate-400">â€” {e.role}</span></h3>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{e.pts.map((x) => <li key={x}>{x}</li>)}</ul>
                  <a href={e.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-cyan-300 hover:underline">GitHub â†—</a>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16">
            <h3 className="mb-5 font-mono text-xs tracking-widest text-cyan-400">CERTIFICATIONS & TRAINING</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {certs.map(([a, b]) => (
                <div key={a} className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-cyan-400/40"><p className="text-lg font-bold text-white">â—† {a}</p><p className="mt-1 text-sm">{b}</p></div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">In preparation: FortiGate Â· ISO/IEC 27001 & 27002</p>
          </Reveal>
        </section>

        {/* TERMINAL */}
        <section id="terminal" className="mx-auto max-w-3xl px-6 py-24">
          <Head n="05" k="Interactive" t="Try the terminal." />
          <Reveal><Terminal /></Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
          <Reveal className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-transparent p-10 md:p-16">
            <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">06 / LET&apos;S CONNECT</p>
            <h2 className="mt-3 text-4xl font-bold text-white md:text-6xl">Build something secure.</h2>
            <p className="mt-5 max-w-2xl text-lg">I am looking for a 6-month PFE internship starting January 2027 in cybersecurity, SOC, DevSecOps, Cloud Security or Security Engineering.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${MAIL}`} className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#060b17] transition hover:bg-cyan-300">{MAIL}</a>
              <a href="tel:+21694452202" className="rounded-lg border border-white/15 px-6 py-3 text-white hover:border-cyan-400/50">+216 94 452 202</a>
              <a href={CV} download className="rounded-lg border border-white/15 px-6 py-3 text-white hover:border-cyan-400/50">Download CV</a>
            </div>
          </Reveal>
        </section>

        <footer className="border-t border-white/5 py-8 text-center font-mono text-xs text-slate-500">
          <div className="mb-3 flex justify-center gap-6">
            <a href={GH} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">GitHub</a>
            <a href={LI} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300">LinkedIn</a>
            <a href="#top" className="hover:text-cyan-300">â†‘ Top</a>
          </div>
          Â© 2026 JABER BOUBAKER Â· ARIANA, TUNISIA
        </footer>
      </main>
    </MotionConfig>
  );
}
