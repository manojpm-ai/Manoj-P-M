import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, MotionValue, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { me, projects, skills, education, certs } from "./data";

type Page = "about" | "projects" | "experience" | "skills" | "resume" | "contact";
type View = "home" | Page;
const pages: Page[] = ["about", "projects", "experience", "skills", "resume", "contact"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const ease = [0.25, 0.8, 0.25, 1] as const;

const walls = [
  "radial-gradient(900px 600px at 88% 70%, #f0802f 0%, transparent 60%), radial-gradient(700px 500px at 70% 20%, #7a3a1c 0%, transparent 65%), linear-gradient(100deg, #14171a 0%, #1b1b1d 38%, #3b2418 62%, #b8501f 88%, #e8832e 100%)",
  "radial-gradient(900px 600px at 85% 75%, #1fb6a6 0%, transparent 60%), radial-gradient(700px 500px at 65% 15%, #1d4c6b 0%, transparent 65%), linear-gradient(100deg, #0c1214 0%, #111a1c 40%, #123a46 70%, #1d8a88 100%)",
  "radial-gradient(900px 600px at 85% 75%, #d94a8c 0%, transparent 60%), radial-gradient(700px 500px at 65% 15%, #4a2a8f 0%, transparent 65%), linear-gradient(100deg, #0f0c14 0%, #181321 40%, #3a2161 70%, #a8326e 100%)",
];

const meta: Record<Page, { eyebrow: string; title: string; sub: string }> = {
  about: { eyebrow: "PORTFOLIO / ABOUT", title: "Explainable by design.", sub: "AI that shows its working, wrapped in software people can actually use." },
  projects: { eyebrow: "PORTFOLIO / PROJECTS", title: "Things I have shipped.", sub: "Applied AI, institutional platforms and machine learning pipelines." },
  experience: { eyebrow: "PORTFOLIO / BACKGROUND", title: "Learning in public.", sub: "Education, coursework and verified certifications." },
  skills: { eyebrow: "PORTFOLIO / SKILLS", title: "Tools I reach for.", sub: "From OCR and LLM pipelines to React dashboards and REST APIs." },
  resume: { eyebrow: "PORTFOLIO / RESUME", title: "The short version.", sub: "Two pages covering projects, skills and certifications." },
  contact: { eyebrow: "PORTFOLIO / LET'S TALK", title: "Let's build something real.", sub: "An internship, a project idea or a collaboration? Let's connect." },
};

function useClock() {
  const [d, setD] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setD(new Date()), 1000); return () => clearInterval(t); }, []);
  return d;
}
const t12 = (d: Date) => `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")}`;
const dShort = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
function StatusTime() {
  const now = useClock();
  return <span>{now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }).toUpperCase().replace(",", "")} {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</span>;
}

const GH = "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z";

const APPLE = "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
const Apple = ({ size = 16, fill = "currentColor" }: { size?: number; fill?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} aria-hidden="true"><path d={APPLE} /></svg>
);
const ICONS: Record<Page, string> = {
  about: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  projects: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  skills: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  experience: "M3 8h18v11H3zM9 8V5h6v3M3 13h18",
  resume: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7",
  contact: "M3 6h18v12H3zM3 7l9 7 9-7",
};
const Ico = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

function Splash({ onEnter }: { onEnter: () => void }) {
  const d = useClock();
  const y0 = useRef(0);
  return (
    <motion.div className="splash" onClick={onEnter} onWheel={(e) => e.deltaY > 20 && onEnter()}
      onTouchStart={(e) => (y0.current = e.touches[0].clientY)} onTouchEnd={(e) => y0.current - e.changedTouches[0].clientY > 40 && onEnter()}
      exit={{ y: "-100%" }} transition={{ duration: 0.5, ease }}>
      <div className="grid" />
      <div className="s-top">
        <div className="logo"><span>M.</span><b>MANOJ P M <em>/</em> PORTFOLIO</b></div>
        <div className="mono"><i className="dot" /> OPEN TO BUILD</div>
      </div>
      <motion.div className="s-time" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, duration: 0.65, ease }}>
        <p className="mono">LOCAL TIME</p><h2>{t12(d)}</h2><p className="date">{dShort(d)}</p><hr /><p className="mono">INDIA STANDARD TIME</p>
      </motion.div>
      <div className="s-main">
        <p className="mono">AI ENGINEER <em>·</em> FULL STACK DEVELOPER</p>
        <div className="mask"><motion.h1 initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.7, ease, delay: 0.08 }}>MANOJ'S</motion.h1></div>
        <div className="mask"><motion.h1 className="lime" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.7, ease, delay: 0.18 }}>PORTFOLIO.</motion.h1></div>
        <p className="tag">{me.tagline}</p>
        <div className="chips">{["EXPLAINABLE AI", "LLM PIPELINES", "FULL STACK"].map((c) => <span key={c}>{c}</span>)}</div>
      </div>
      <motion.button className="enter" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.45, ease }}>
        <span className="arrow">↑</span><span><b>Swipe up to enter</b><small>Or press Enter / click anywhere</small></span><em>ENTER ↗</em>
      </motion.button>
      <div className="s-bot mono"><span>PORTFOLIO / 2026</span><span>MADE TO BE EXPLORED</span></div>
    </motion.div>
  );
}

function reply(q: string) {
  const s = q.toLowerCase();
  if (/stack|tech|skill|language|tool/.test(s)) return Object.entries(skills).map(([k, v]) => `${k}: ${v.join(", ")}`).join("\n");
  if (/project|built|build|work/.test(s)) return projects.map((p) => `• ${p.title} (${p.stack})`).join("\n");
  if (/educat|college|study|degree|course|cert/.test(s)) return `${education.degree} at ${education.school}, ${education.years}. Certifications include ${certs.slice(0, 4).map((c) => c.split(" - ")[0]).join(", ")} and more.`;
  if (/contact|email|reach|hire|intern/.test(s)) return `Manoj is open to AI, ML, LLM and full-stack internships. Email ${me.email} or use the Contact page.`;
  if (/who|about|intro/.test(s)) return me.summary;
  return "I can answer questions about Manoj's tech stack, projects, education or how to contact him. Try one of the suggestions.";
}

function Assistant() {
  const [msgs, setMsgs] = useState<{ r: "u" | "a"; t: string }[]>([{ r: "a", t: "Connected to Manoj's portfolio. Ask me about his projects, tech stack, education or how to reach him." }]);
  const [v, setV] = useState(""); const [busy, setBusy] = useState(false);
  const messages = useRef<HTMLDivElement>(null);
  const didMount = useRef(false);
  const ask = (q: string) => {
    if (!q.trim() || busy) return;
    setMsgs((m) => [...m, { r: "u", t: q }]); setV(""); setBusy(true);
    setTimeout(() => { setMsgs((m) => [...m, { r: "a", t: reply(q) }]); setBusy(false); }, 650);
  };
  useEffect(() => {
    if (!didMount.current) { didMount.current = true; return; }
    const container = messages.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      container.scrollTop = container.scrollHeight;
    } else {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }
  }, [msgs, busy]);
  return (
    <div className="card chat">
      <header><span className="vb">M</span><b>Portfolio Assistant</b></header>
      <div className="msgs" ref={messages}>
        {msgs.map((m, i) => <motion.p key={i} className={m.r} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>{m.t}</motion.p>)}
        {busy && <p className="a typing"><i /><i /><i /></p>}
        {msgs.length === 1 && <div className="sugg"><small className="mono">SUGGESTED INQUIRIES:</small>
          {["What's his tech stack?", "Tell me about his projects.", "What is his education?", "How can I contact him?"].map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}</div>}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(v); }}>
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Ask about Manoj..." /><button aria-label="Send">➤</button>
      </form>
    </div>
  );
}

function Home({ go, mouseX }: { go: (v: View) => void; mouseX: MotionValue<number> }) {
  return (
    <motion.div className="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65, ease }}>
      <div className="mobile-hero">
        <motion.div className="card photo" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.06, duration: 0.7, ease }}>
          <img className="portrait" src="/me.jpg" alt="Manoj P M" />
          <div className="badge"><i className="dot" />Open for Internships • CSE '28</div>
        </motion.div>
        <div className="mobile-apps">
          <div className="mobile-app">
            <DockIcon mouseX={mouseX} label="Email" bg="#1a1a1d" onClick={() => (window.location.href = `mailto:${me.email}`)}><b style={{ color: "#ea4335", fontSize: 28 }}>M</b></DockIcon>
            <span>Email</span>
          </div>
          <div className="mobile-app">
            <DockIcon mouseX={mouseX} label="Projects" bg="#14121c" onClick={() => go("projects")}><Ico d={ICONS.projects} /></DockIcon>
            <span>Projects</span>
          </div>
          <div className="mobile-app">
            <DockIcon mouseX={mouseX} label="About this Mac" bg="#f6f6f2" onClick={() => go("about")}><Apple size={28} fill="#ff2d55" /></DockIcon>
            <span>About</span>
          </div>
          <div className="mobile-app">
            <DockIcon mouseX={mouseX} label="Resume" bg="#f4f4ef" onClick={() => go("resume")}><span style={{ color: "#111" }}>▤</span></DockIcon>
            <span>Resume</span>
          </div>
        </div>
      </div>
      <motion.div className="card caps" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.16, duration: 0.7, ease }}>
        <small className="mono">CAPABILITIES / 02</small><span className="pill-s">Core areas</span><h2>Where I focus.</h2>
        <div className="cap"><i>◈</i><div><h3>Explainable AI & LLMs</h3><p>OCR-to-LLM pipelines that grade against rubrics and show their reasoning.</p></div></div>
        <div className="cap"><i>⎇</i><div><h3>Full Stack Engineering</h3><p>React, TypeScript, FastAPI and Node apps backed by MongoDB, SQLite and MySQL.</p></div></div>
      </motion.div>
      <motion.div className="card profile" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.26, duration: 0.7, ease }}>
        <small className="mono">PROFILE / 01</small><span className="pill-s">CSE '28</span><h2>Built around people.</h2>
        <p>I'm <b>Manoj P M</b>, an AI and full-stack developer based in Mysuru, Karnataka. I build <em className="hl">explainable AI</em> systems, LLM pipelines and dependable web apps.</p>
        <p>Studying CSE (AI) at MIT Mysore, with projects spanning handwritten script grading, institutional analytics and machine learning.</p>
        <div className="stats"><div><b>3</b>Engineering projects</div><div><b>10</b>Verified certifications</div><div><b>2028</b>Graduating</div></div>
      </motion.div>
      <motion.div className="chatwrap" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.36, duration: 0.7, ease }}><Assistant /></motion.div>
      <motion.div className="card now" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.46, duration: 0.7, ease }}>
        <div className="disc"><span>M</span></div>
        <div><small className="mono">NOW BUILDING</small><h3>Smart Evaluation System</h3><p>OCR + LLM grading for handwritten scripts</p>
          <button className="lbtn" onClick={() => go("projects")}>See projects ↗</button></div>
      </motion.div>
    </motion.div>
  );
}

function PageBody({ page }: { page: Page }) {
  const m = meta[page];
  const [f, setF] = useState({ name: "", email: "", subject: "", msg: "" });
  const send = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.subject || "Portfolio inquiry")}&body=${encodeURIComponent(`${f.msg}\n\n${f.name} (${f.email})`)}`;
  };
  return (
    <>
      <p className="eyebrow">{m.eyebrow}</p><h1 className="big">{m.title}</h1><p className="lede">{m.sub}</p><hr className="rule" />
      {page === "about" && <div className="two"><div><p className="body">{me.summary}</p><p className="muted">{me.city}</p></div>
        <div className="stats big"><div><b>3</b>Projects</div><div><b>10</b>Certifications</div><div><b>2028</b>Graduating</div></div></div>}
      {page === "projects" && <div className="plist">{projects.map((p, i) => (
        <motion.article key={p.title} className="proj" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1, duration: 0.7, ease }}>
          <h3>{p.title}</h3><p className="mono lime-t">{p.stack}</p><p>{p.text}</p>{p.link && <a className="lbtn" href={p.link} target="_blank" rel="noreferrer">View on GitHub ↗</a>}
        </motion.article>))}</div>}
      {page === "experience" && <div className="two"><article className="proj"><h3>{education.school}</h3><p className="mono lime-t">{education.years}</p><p>{education.degree}</p><p className="muted">{education.coursework}</p></article>
        <ul className="certs">{certs.map((c) => <li key={c}>{c}</li>)}</ul></div>}
      {page === "skills" && <div className="skills">{Object.entries(skills).map(([k, v]) => <div key={k}><h3>{k}</h3><div className="tags">{v.map((s) => <span key={s}>{s}</span>)}</div></div>)}</div>}
      {page === "resume" && <div className="row"><a className="solid" href="/Manoj_PM_Resume.pdf" target="_blank" rel="noreferrer">Open resume ↗</a><a className="ghost" href="/Manoj_PM_Resume.pdf" download>Download PDF</a></div>}
      {page === "contact" && <div className="two">
        <div className="clist"><div><small className="mono">EMAIL</small><a href={`mailto:${me.email}`}>{me.email}</a></div><div><small className="mono">BASED IN</small><span>{me.city}</span></div>
          <small className="mono">FIND ME AROUND THE WEB</small><div className="row"><a className="ghost" href={me.github} target="_blank" rel="noreferrer">GitHub</a><a className="ghost" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div>
        <form className="card form" onSubmit={send}><h3>Send a direct message</h3>
          <div className="r2"><label>Your name<input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Alex Smith" /></label>
            <label>Your email<input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="alex@example.com" /></label></div>
          <label>Subject<input value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} placeholder="Internship / Collaboration / Project inquiry" /></label>
          <label>Message<textarea required rows={4} value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} placeholder="Tell me what you have in mind" /></label>
          <button className="solid">Send message</button></form></div>}
    </>
  );
}

function DockIcon({ mouseX, label, onClick, children, bg }: { mouseX: MotionValue<number>; label: string; onClick: () => void; children: React.ReactNode; bg: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const dist = useTransform(mouseX, (x) => { const b = ref.current?.getBoundingClientRect(); return b ? x - b.x - b.width / 2 : 999; });
  const scale = useSpring(useTransform(dist, [-130, 0, 130], [1, 1.56, 1]), { stiffness: 260, damping: 30, mass: 0.65 });
  const reduceMotion = useReducedMotion();
  return (
    <motion.button ref={ref} className="dicon" style={{ width: 54, height: 54, scale: reduceMotion ? 1 : scale, transformOrigin: "bottom center", background: bg }} onClick={onClick} whileTap={{ scale: 0.92 }} transition={{ duration: 0.45, ease }} aria-label={label}>
      {children}<i className="tip">{label}</i>
    </motion.button>
  );
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [view, setView] = useState<View>("home");
  const [wp, setWp] = useState(0);
  const [menu, setMenu] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [custom, setCustom] = useState<string | null>(null);
  const mouseX = useMotionValue(Infinity);
  const enter = () => setEntered(true);
  const lock = () => { setEntered(false); setView("home"); setMenu(false); };
  const upload = (f?: File) => { if (!f) return; const r = new FileReader(); r.onload = () => setCustom(String(r.result)); r.readAsDataURL(f); };
  const go = (v: View) => { setView(v); setMenu(false); setMobileNavOpen(false); };
  const nextWall = () => setWp((wp + 1) % walls.length);
  const logout = () => { setMenu(false); setView("home"); };
  const open = (u: string) => window.open(u, "_blank", "noreferrer");

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Enter") setEntered(true); if (e.key === "Escape") { setView("home"); setMobileNavOpen(false); } if (e.ctrlKey && e.metaKey && e.key.toLowerCase() === "q") { setView("home"); setEntered(false); } };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);

  const Pill = ({ p }: { p: Page }) => <button className={`pillnav ${view === p ? "on" : ""}`} onClick={() => go(p)}><Ico d={ICONS[p]} />{cap(p)}</button>;

  return (
    <MotionConfig reducedMotion="user">
    <div className="desk" style={{ background: custom ? `url(${custom}) center/cover` : walls[wp] }} onClick={() => menu && setMenu(false)}>
      <AnimatePresence>{!entered && <Splash onEnter={enter} />}</AnimatePresence>

      <nav className={`menubar ${mobileNavOpen ? "mobile-open" : ""}`}>
        <div>
          <button className={`apple ${menu ? "open" : ""}`} aria-label="Apple menu" onClick={(e) => { e.stopPropagation(); setMenu(!menu); }}><Apple size={15} /></button>
          <b onClick={() => go("home")}>Portfolio</b>
          <div className="nav-links" id="portfolio-navigation">
            <button onClick={() => go("home")}><span className="mobile-nav-icon">⌂</span>Home</button>
            {["resume", "about", "projects", "experience", "skills", "contact"].map((p) => <button key={p} onClick={() => go(p as Page)}><span className="mobile-nav-icon"><Ico d={ICONS[p as Page]} /></span>{cap(p)}</button>)}
          </div>
          <button className="mobile-toggle" aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileNavOpen} aria-controls="portfolio-navigation" onClick={(e) => { e.stopPropagation(); setMobileNavOpen(!mobileNavOpen); }}>
            <span /><span /><span />
          </button>
        </div>
        <StatusTime />
        <AnimatePresence>{menu && (
          <motion.div className="dropdown" initial={{ opacity: 0, scale: 0.96, y: -4 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.48, ease }} onClick={(e) => e.stopPropagation()}>
            <button onClick={() => go("about")}>About This Mac</button><hr />
            <button onClick={() => { setSettings(true); setMenu(false); }}>System Settings...</button>
            <button onClick={() => go("projects")}>App Store...</button><hr />
            <button disabled>Recent Items</button><hr />
            <button onClick={lock}>Lock Screen<kbd>⌃⌘Q</kbd></button>
            <button onClick={lock}>Log Out Manoj...<kbd>⇧⌘Q</kbd></button>
          </motion.div>)}</AnimatePresence>
      </nav>

      {entered && view === "home" && <Home go={go} mouseX={mouseX} />}
      <AnimatePresence>
        {entered && view !== "home" && (
          <motion.div className="panel" initial={{ opacity: 0, scale: 0.98, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.99, y: 10 }} transition={{ duration: 0.5, ease }}>
            <div className="ptabs">
              <button className="pillnav" onClick={() => go("home")}>Home</button>
              {pages.map((p) => <Pill key={p} p={p} />)}
            </div>
            <div className="pscroll"><AnimatePresence mode="wait">
              <motion.div key={view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.45, ease }}>
                <PageBody page={view as Page} /></motion.div></AnimatePresence></div>
          </motion.div>)}
      </AnimatePresence>

      <AnimatePresence>{settings && (
        <motion.div className="settings" initial={{ opacity: 0, scale: 0.98, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.99 }} transition={{ duration: 0.5, ease }}>
          <p className="mono">DESKTOP / APPEARANCE</p><h3>Choose Wallpaper</h3>
          <div className="swatches">{walls.map((w, i) => <button key={i} aria-label={`Wallpaper ${i + 1}`} className={!custom && wp === i ? "on" : ""} style={{ background: w }} onClick={() => { setCustom(null); setWp(i); }} />)}</div>
          <div className="row"><label className="ghost">Upload<input type="file" accept="image/*" hidden onChange={(e) => upload(e.target.files?.[0])} /></label><button className="solid" onClick={() => setSettings(false)}>Done</button></div>
        </motion.div>)}</AnimatePresence>

      <motion.div className="bottom" initial={{ y: 140 }} animate={{ y: entered ? 0 : 140 }} transition={{ delay: 0.1, duration: 0.5, ease }}>
        <div className="side">{(["about", "projects", "skills"] as Page[]).map((p) => <Pill key={p} p={p} />)}</div>
        <div className="dock" onMouseMove={(e) => mouseX.set(e.clientX)} onMouseLeave={() => mouseX.set(Infinity)}>
          <DockIcon mouseX={mouseX} label="GitHub" bg="#14121c" onClick={() => open(me.github)}><svg viewBox="0 0 16 16" width="58%" fill="#a78bfa"><path d={GH} /></svg></DockIcon>
          <DockIcon mouseX={mouseX} label="Email" bg="#1a1a1d" onClick={() => (window.location.href = `mailto:${me.email}`)}><b style={{ color: "#ea4335", fontSize: 28 }}>M</b></DockIcon>
          <DockIcon mouseX={mouseX} label="LinkedIn" bg="#0a66c2" onClick={() => open(me.linkedin)}><b style={{ color: "#fff", fontSize: 26 }}>in</b></DockIcon>
          <DockIcon mouseX={mouseX} label="Home" bg="linear-gradient(145deg,#2dd4bf,#0e8f9a)" onClick={() => go("home")}><span>⌂</span></DockIcon>
          <DockIcon mouseX={mouseX} label="Resume" bg="#f4f4ef" onClick={() => go("resume")}><span style={{ color: "#111" }}>▤</span></DockIcon>
          <DockIcon mouseX={mouseX} label="About this Mac" bg="#f6f6f2" onClick={() => go("about")}>
            <svg viewBox="0 0 24 24" width="52%" height="52%"><defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff8aa1" /><stop offset="1" stopColor="#ff2d55" /></linearGradient></defs><path d={APPLE} fill="url(#ag)" /></svg></DockIcon>
          <DockIcon mouseX={mouseX} label="Wallpaper" bg="linear-gradient(145deg,#1d2b64,#0d1033)" onClick={nextWall}><span>▣</span></DockIcon>
        </div>
        <div className="side">{(["experience", "resume", "contact"] as Page[]).map((p) => <Pill key={p} p={p} />)}</div>
      </motion.div>
    </div>
    </MotionConfig>
  );
}
