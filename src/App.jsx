import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, useMotionValueEvent, useVelocity, useMotionValue, AnimatePresence, animate } from 'motion/react';
import Lenis from 'lenis';
import { Player } from '@remotion/player';
import { Showreel, SHOWREEL_FRAMES } from './remotion/Showreel';
import { person, reels, channels, stats, tools, cases, tracks, media, design } from './data';
import { Fold, About, Method, CaseStudy, useCoverflow } from './Deep';

const CHAPTERS = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'reels', label: 'Reels' },
  { id: 'numbers', label: 'Numbers' },
  { id: 'method', label: 'Method' },
  { id: 'channels', label: 'Channels' },
  { id: 'design', label: 'Design' },
  { id: 'applyn', label: 'ApplyN' },
  { id: 'krutiai', label: 'KrutiAI' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'contact', label: 'Contact' },
];

let lenis;

/* ---------- film leader intro ---------- */
function Leader({ onDone }) {
  const [n, setN] = useState(3);
  useEffect(() => {
    if (n === 0) { const t = setTimeout(onDone, 80); return () => clearTimeout(t); }
    const t = setTimeout(() => setN(n - 1), 240);
    return () => clearTimeout(t);
  }, [n, onDone]);
  return (
    <motion.div className="leader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
      <div className="leader-ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" /><motion.circle key={n} cx="100" cy="100" r="88" className="sweep" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.24, ease: 'linear' }} /></svg>
        <span>{n || '●'}</span>
      </div>
      <div className="leader-meta mono"><span>ANKIT_SINGH_PATEL.mp4</span><span>4K · 30 FPS</span></div>
    </motion.div>
  );
}

/* ---------- cursor ---------- */
function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const [label, setLabel] = useState('');
  const last = useRef('');
  useEffect(() => {
    let cur = '';
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target.closest?.('[data-cursor]');
      const l = t ? t.getAttribute('data-cursor') : '';
      if (l !== cur) { cur = l; if (l) last.current = l; setLabel(l); }
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <motion.div className={`cursor ${label ? 'big' : ''}`} style={{ x, y }}>
      <i className="cursor-ring" /><i className="cursor-dot" />
      <span className="cursor-label">{label || last.current}</span>
    </motion.div>
  );
}

/* ---------- HUD: timecode + chapter scrubber ---------- */
function Hud() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const tcRef = useRef();
  const [active, setActive] = useState('top');
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const total = Math.round(v * 30 * 150); // the page plays like a 150-second film
    const s = Math.floor(total / 30), f = total % 30;
    const p2 = (n) => String(n).padStart(2, '0');
    if (tcRef.current) tcRef.current.textContent = `00:${p2(Math.floor(s / 60))}:${p2(s % 60)}:${p2(f)}`;
  });
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -54% 0px' });
    CHAPTERS.forEach((c) => { const el = document.getElementById(c.id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  const go = (id) => lenis ? lenis.scrollTo(`#${id}`, { duration: 1.1 }) : document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <>
      <header className="hud-top mono">
        <a className="brand" onClick={() => go('top')} data-cursor="TOP">ANKIT<span>●</span>SINGH<span>●</span>PATEL</a>
        <span className="rec"><i /> REC <b ref={tcRef}>00:00:00:00</b></span>
        <a className="hire" onClick={() => go('contact')} data-cursor="HI">Hire me ↗</a>
      </header>
      <nav className="scrubber mono">
        <div className="scrub-track"><motion.div className="scrub-fill" style={{ scaleX: smooth }} /></div>
        <div className="scrub-marks">
          {CHAPTERS.map((c, i) => (
            <button key={c.id} className={active === c.id ? 'on' : ''} onClick={() => go(c.id)} data-cursor="JUMP">
              <em>{String(i).padStart(2, '0')}</em>{c.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}

/* ---------- helpers ---------- */
const Split = ({ text, delay = 0, className = '' }) => (
  <span className={`split ${className}`} aria-label={text}>
    {text.split('').map((ch, i) => (
      <span className="mask" key={i} aria-hidden>
        <motion.span initial={{ y: '110%' }} animate={{ y: '0%' }} transition={{ delay: delay + i * 0.035, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>{ch === ' ' ? '\u00a0' : ch}</motion.span>
      </span>
    ))}
  </span>
);

const Reveal = ({ children, delay = 0, y = 40, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-12% 0px' }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>
);

function Magnetic({ children, className, href, onClick, cursor }) {
  const ref = useRef();
  const [o, setO] = useState({ x: 0, y: 0 });
  return (
    <motion.a ref={ref} className={className} href={href} onClick={onClick} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" data-cursor={cursor}
      onPointerMove={(e) => { const r = ref.current.getBoundingClientRect(); setO({ x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35 }); }}
      onPointerLeave={() => setO({ x: 0, y: 0 })} animate={o} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
      {children}
    </motion.a>
  );
}

function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-20% 0px' });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, value]);
  return <span ref={ref}>{v.toFixed(decimals)}<i>{suffix}</i></span>;
}

/* ---------- sections ---------- */
function Hero({ ready }) {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const rot = useTransform(scrollYProgress, [0, 1], [-3, 4]);
  const ry = useTransform(scrollYProgress, [0, 1], [-14, 32]);
  const rx = useTransform(scrollYProgress, [0, 1], [6, 18]);
  const pz = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const cz = useTransform(scrollYProgress, [0, 1], [0, -420]);
  const cop = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const tiltY = useSpring(useTransform(mx, (v) => v * 14), { stiffness: 80, damping: 18 });
  const tiltX = useSpring(useTransform(my, (v) => -v * 10), { stiffness: 80, damping: 18 });
  const player = useRef();
  const onScreen = useInView(ref, { margin: '0px 0px -10% 0px' });
  useEffect(() => { const p = player.current; if (!p) return; onScreen ? p.play() : p.pause(); }, [onScreen]);
  return (
    <section id="top" className="hero" ref={ref} onPointerMove={(e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); }}>
      <motion.div className="hero-copy" style={{ z: cz, opacity: cop }}>
        <motion.p className="kicker mono" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
          <i /> Social media creator · AI video maker · Hindi & English
        </motion.p>
        {ready && (
          <h1>
            <Split text="Ankit" delay={0.15} />
            <Split text="Singh Patel" delay={0.35} className="serif" />
          </h1>
        )}
        <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.1, duration: 0.8 }}>
          I make videos people can’t scroll past. My Instagram page <b>Green Garden</b> hit <b className="hl">4.4M reel plays</b> in its first month, with Google Flow, ChatGPT, Claude and Gemini doing the heavy lifting and me doing the storytelling.
        </motion.p>
        <motion.div className="cta-row" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.35 }}>
          <Magnetic className="btn solid" onClick={() => lenis?.scrollTo('#reels', { duration: 1.6 })} cursor="WATCH">See the reels</Magnetic>
          <Magnetic className="btn ghost" href={`mailto:${person.email}`} cursor="MAIL">Work with me</Magnetic>
        </motion.div>
      </motion.div>
      <motion.div className="hero-tilt" style={{ rotateY: tiltY, rotateX: tiltX }}>
      <motion.div className="hero-player" style={{ y, rotate: rot, rotateY: ry, rotateX: rx, z: pz }} initial={{ opacity: 0, clipPath: 'inset(50% 0 50% 0 round 28px)' }} animate={ready ? { opacity: 1, clipPath: 'inset(0% 0 0% 0 round 28px)' } : {}} transition={{ delay: 0.5, duration: 1.2, ease: [0.76, 0, 0.24, 1] }} data-cursor="LIVE">
        <Player ref={player} component={Showreel} durationInFrames={SHOWREEL_FRAMES} compositionWidth={1080} compositionHeight={1350} fps={30} autoPlay loop muted controls={false} clickToPlay={false} acknowledgeRemotionLicense style={{ width: '100%', aspectRatio: '1080/1350' }} />
        <div className="player-tag mono">Rendered live with Remotion</div>
      </motion.div>
      </motion.div>
      <div className="scroll-hint mono">Scroll to play ↓</div>
    </section>
  );
}

function Marquee() {
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const skew = useSpring(useTransform(vel, [-2000, 0, 2000], [-8, 0, 8]), { stiffness: 200, damping: 40 });
  const row = [...tools, ...tools];
  return (
    <motion.div className="marquee" style={{ skewY: skew }}>
      <div className="marquee-inner">
        {row.map((t, i) => <span key={i}>{t}<b>✦</b></span>)}
      </div>
    </motion.div>
  );
}

function ReelCard({ r, i }) {
  const vref = useRef();
  const wrap = useRef();
  const inView = useInView(wrap, { margin: '-15% 0px' });
  const [hover, setHover] = useState(false);
  useEffect(() => { const v = vref.current; if (!v) return; (inView && (r.hero || hover)) ? v.play().catch(() => {}) : v.pause(); }, [inView, hover, r.hero]);
  return (
    <motion.a ref={wrap} className={`reel ${r.hero ? 'reel-hero' : ''}`} href={`https://www.instagram.com/reel/${r.id}/`} target="_blank" rel="noreferrer" data-cursor="OPEN"
      initial={{ opacity: 0, y: 80, rotate: i % 2 ? 3 : -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -14 }} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
      <div className={`phone ${r.hero || hover ? 'live' : ''}`}>
        <img src={media(`reels/${r.id}.jpg`)} alt={r.title} loading="lazy" />
        <video ref={vref} src={media(`reels/${r.id}.mp4`)} muted loop playsInline preload={r.hero ? 'auto' : 'none'} />
        <div className="phone-ui mono"><span>@green_gardee</span><span>♥ {r.likes}</span></div>
      </div>
      <div className="reel-meta">
        <strong>{r.plays}</strong><span className="mono">plays</span>
        <p>{r.title}</p>
      </div>
    </motion.a>
  );
}

function Reels() {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const slots = useRef([]);
  const bend = useCoverflow(slots, scrollYProgress);
  useEffect(() => { bend(); window.addEventListener('resize', bend); return () => window.removeEventListener('resize', bend); }, []);
  return (
    <section id="reels" className="reels" ref={ref}>
      <div className="reels-sticky">
        <motion.div className="reel-track" style={{ x }}>
        <div className="sec-head">
          <span className="mono chap">02 / Instagram</span>
          <h2>Green Garden<span className="serif"> grew from zero</span></h2>
          <p>A gardening page I started, scripted, generated and edited myself. Every reel follows one idea: <em>tiny beginning, satisfying ending</em>.</p>
          <Magnetic className="btn ghost small" href={person.links.instagram} cursor="FOLLOW">@green_gardee ↗</Magnetic>
        </div>
          {reels.map((r, i) => <div className="reel-slot" key={r.id} ref={(el) => (slots.current[i] = el)}><div className="reel-3d"><ReelCard r={r} i={i} /></div></div>)}
        </motion.div>
      </div>
    </section>
  );
}

function Numbers() {
  return (
    <Fold id="numbers" className="numbers" kind="lift">
      <span className="mono chap">03 / Numbers</span>
      <div className="num-grid">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="num">
            <div className="num-big"><Counter value={s.value} decimals={s.decimals} suffix={s.suffix} /></div>
            <p>{s.label}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="num-note mono">All numbers are public Instagram counts from Green Garden, Aug–Dec 2026.</Reveal>
    </Fold>
  );
}

function Tilt({ children, className, onClick, cursor }) {
  const [t, setT] = useState({ rx: 0, ry: 0 });
  return (
    <motion.button className={className} onClick={onClick} data-cursor={cursor}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setT({ ry: ((e.clientX - r.left) / r.width - 0.5) * 14, rx: -((e.clientY - r.top) / r.height - 0.5) * 14 }); }}
      onPointerLeave={() => setT({ rx: 0, ry: 0 })} animate={{ rotateX: t.rx, rotateY: t.ry }} transition={{ type: 'spring', stiffness: 250, damping: 20 }}>
      {children}
    </motion.button>
  );
}

function Channels({ onPlay }) {
  const [tab, setTab] = useState('selected');
  const ch = channels.find((c) => c.key === tab);
  return (
    <Fold id="channels" className="channels" kind="drop">
      <div className="sec-head wide">
        <span className="mono chap">05 / YouTube</span>
        <h2>Three channels,<span className="serif"> three voices</span></h2>
      </div>
      <div className="tabs mono">
        {channels.map((c) => (
          <button key={c.key} className={tab === c.key ? 'on' : ''} onClick={() => setTab(c.key)} data-cursor="SWITCH">
            {tab === c.key && <motion.i layoutId="tabpill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span>{c.name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45 }}>
          <div className="ch-intro">
            <p><b>{ch.tag}.</b> {ch.blurb}</p>
            {ch.url && <Magnetic className="btn ghost small" href={ch.url} cursor="VISIT">Visit channel ↗</Magnetic>}
          </div>
          <div className={`thumbs n${ch.videos.length}`}>
            {ch.videos.map((v, i) => (
              <motion.div key={v.id} initial={{ opacity: 0, rotateX: -55, z: -240, y: 60 }} whileInView={{ opacity: 1, rotateX: 0, z: 0, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ delay: i * 0.09, duration: 1, ease: [0.16, 1, 0.3, 1] }} className={i === 0 ? 'feat' : ''}>
                <Tilt className="thumb" onClick={() => onPlay(v.id)} cursor="PLAY">
                  <img src={media(`yt/${v.id}.jpg`)} alt={v.title} loading="lazy" />
                  <span className="play">▶</span>
                  <div className="thumb-cap"><p>{v.title}</p>{v.views && <span className="mono">{v.views}</span>}</div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </Fold>
  );
}

/* ---------- Graphic design: a pinboard of posts, opened one project at a time ---------- */
function Design({ onOpen }) {
  const [tab, setTab] = useState('client');
  const grp = design.groups.find((x) => x.key === tab);
  const list = design.projects.filter((p) => p.group === tab);
  return (
    <Fold id="design" className="design" kind="lift">
      <div className="sec-head wide">
        <span className="mono chap">06 / Graphic design</span>
        <h2>Posts that sell,<span className="serif"> not decorate</span></h2>
        <p className="ds-lead">{design.intro}</p>
      </div>
      <div className="tabs mono">
        {design.groups.map((c) => (
          <button key={c.key} className={tab === c.key ? 'on' : ''} onClick={() => setTab(c.key)} data-cursor="SWITCH">
            {tab === c.key && <motion.i layoutId="dspill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span>{c.name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45 }}>
          <p className="ds-note">{grp.blurb}</p>
          <div className="ds-board">
            {list.map((p, i) => (
              <motion.div key={p.key} className="ds-item" initial={{ opacity: 0, rotateX: -40, y: 60 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }} viewport={{ once: true, margin: '-6% 0px' }} transition={{ delay: (i % 3) * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
                <Tilt className="ds-card" onClick={() => onOpen({ p, i: 0 })} cursor="OPEN">
                  <img src={media(`${p.images[0].src}-t.webp`)} alt={p.images[0].alt} loading="lazy" style={{ aspectRatio: p.images[0].r }} />
                  {p.images.length > 1 && <span className="ds-count mono">{p.images.length} pieces</span>}
                </Tilt>
                <div className="ds-cap">
                  <p><b>{p.title}</b> <span>{p.kind}</span></p>
                  <p className="ds-idea">{p.idea}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </Fold>
  );
}

function DesignBox({ p, start, onClose }) {
  const [i, setI] = useState(start);
  const n = p.images.length;
  const go = (d) => setI((v) => (v + d + n) % n);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    lenis?.stop();
    return () => { window.removeEventListener('keydown', k); lenis?.start(); };
  }, [n]);
  const im = p.images[i];
  return (
    <motion.div className="lightbox ds-box" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} data-cursor="CLOSE">
      <motion.div className="ds-frame" initial={{ scale: 0.94, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }} onClick={(e) => e.stopPropagation()} data-cursor="">
        <div className="ds-view">
          <AnimatePresence mode="wait">
            <motion.img key={im.src} src={media(`${im.src}.webp`)} alt={im.alt} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }} />
          </AnimatePresence>
          {n > 1 && <><button className="ds-arrow l mono" onClick={() => go(-1)} aria-label="Previous">←</button><button className="ds-arrow r mono" onClick={() => go(1)} aria-label="Next">→</button></>}
        </div>
        <aside className="ds-side">
          <span className="mono chap">{p.group === 'client' ? 'Client work' : 'Self-initiated · invented brand'}</span>
          <h3>{p.title}</h3>
          <p className="ds-kind mono">{p.kind}</p>
          <p>{p.idea}</p>
          <p className="ds-alt">{im.alt}{n > 1 && <span className="mono"> · {i + 1} / {n}</span>}</p>
          <div className="ds-tags">{p.tags.map((t) => <span key={t} className="mono">{t}</span>)}</div>
          {n > 1 && <div className="ds-strip">{p.images.map((x, j) => (
            <button key={x.src} className={j === i ? 'on' : ''} onClick={() => setI(j)} aria-label={x.alt}><img src={media(`${x.src}-t.webp`)} alt="" /></button>
          ))}</div>}
        </aside>
      </motion.div>
      <button className="lb-close mono" onClick={onClose}>Close ✕</button>
    </motion.div>
  );
}

/* the editor panel stands up from flat on the desk, like opening a laptop */
function Tl3d({ children }) {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const z = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  return <motion.div ref={ref} className="fold-inner" style={{ rotateX, z, transformOrigin: '50% 100%' }}>{children}</motion.div>;
}

function Timeline() {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 40%'] });
  const head = useTransform(scrollYProgress, (v) => `calc(110px + ${v} * (100% - 128px))`);
  // 2016-2026 take the first 60%, the creator year 2026 is zoomed into the last 40%
  const pos = (y) => (y <= 2026 ? ((y - 2016) / 10) * 0.6 : 0.6 + (y - 2026) * 0.4) * 100;
  const marks = [[2016, '2016'], [2018, '2018'], [2020, '2020'], [2022, '2022'], [2024, '2024'], [2026, '2026'], [2026.6, 'Aug'], [2026.92, 'Dec'], [2027, 'Now']];
  return (
    <section id="timeline" className="timeline fold" ref={ref}>
      <Tl3d>
      <div className="sec-head wide">
        <span className="mono chap">09 / Timeline</span>
        <h2>Ten years on<span className="serif"> one edit</span></h2>
        <p>Front desk, customer care and running my own service desk taught me how people talk, and what makes them listen. Creating is where all of it comes together.</p>
      </div>
      <div className="editor">
        <div className="ruler mono">{marks.map(([y, l]) => <span key={l} style={{ left: `${pos(y)}%` }}>{l}</span>)}</div>
        <div className="zoom-zone mono" style={{ left: `calc(110px + ${pos(2026) / 100} * (100% - 128px))` }}><span>2026, zoomed in</span></div>
        {tracks.map((t, ti) => (
          <div className="track" key={ti}>
            <span className="lane mono">{t.lane}</span>
            <div className="lane-body">
              {t.items.map((it, k) => (
                <motion.div key={it.title} className={`clip c-${t.lane.toLowerCase()} ${pos(it.to) - pos(it.from) < 5 ? 'narrow' : ''}`} style={{ left: `${pos(it.from)}%`, width: `${pos(it.to) - pos(it.from)}%` }}
                  initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.9, delay: 0.15 * k + ti * 0.1, ease: [0.16, 1, 0.3, 1] }}>
                  <span className="clip-label"><b>{it.title}</b><small>{it.sub}</small></span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
        <motion.div className="playhead" style={{ left: head }}><i /></motion.div>
      </div>
      <div className="certs">
        <Reveal className="cert-col"><span className="mono">Languages</span><p>Hindi (native) · English</p></Reveal>
        <Reveal className="cert-col" delay={0.08}><span className="mono">Certifications</span><p>CEH · eCPPTv2 · eJPT — a security background that makes me careful with data and accounts.</p></Reveal>
        <Reveal className="cert-col" delay={0.16}><span className="mono">Education</span><p>BA, University of Allahabad (2025) · Diploma CSE, BTEUP · Jetking Network Admin</p></Reveal>
      </div>
      </Tl3d>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(person.email); setCopied(true); setTimeout(() => setCopied(false), 1800); };
  return (
    <Fold id="contact" className="contact" kind="push">
      <span className="mono chap">10 / Contact</span>
      <h2 className="giant">
        <Reveal>Let’s make your</Reveal>
        <Reveal delay={0.08}><span className="serif">audience</span> stop</Reveal>
        <Reveal delay={0.16}>scrolling.</Reveal>
      </h2>
      <div className="contact-row">
        <button className="mail" onClick={copy} data-cursor={copied ? 'COPIED' : 'COPY'}>{person.email}<span className="mono">{copied ? 'copied ✓' : 'click to copy'}</span></button>
        <div className="socials mono">
          <a href={person.links.linkedin} target="_blank" rel="noreferrer" data-cursor="OPEN">LinkedIn ↗</a>
          <a href={person.links.instagram} target="_blank" rel="noreferrer" data-cursor="OPEN">Instagram ↗</a>
          <a href={person.links.baniya} target="_blank" rel="noreferrer" data-cursor="OPEN">Baniya Dimag ↗</a>
          <a href={person.links.blank} target="_blank" rel="noreferrer" data-cursor="OPEN">Blank Cheque ↗</a>
          <a href={person.links.applyn} target="_blank" rel="noreferrer" data-cursor="OPEN">ApplyN ↗</a>
        </div>
      </div>
      <footer className="mono"><span>{person.location}</span><span>Built in React + Remotion · {new Date().getFullYear()}</span></footer>
    </Fold>
  );
}

/* YouTube player: loaded in the background so a click plays at once.
   If the browser blocks sound on autoplay, play muted straight away and offer one tap for sound. */
let ytApi;
export function loadYT() {
  if (ytApi) return ytApi;
  ytApi = new Promise((res) => {
    if (window.YT?.Player) return res(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); res(window.YT); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    document.head.appendChild(s);
  });
  return ytApi;
}

function Lightbox({ id, onClose }) {
  const host = useRef();
  const player = useRef();
  const [muted, setMuted] = useState(false);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && close.current();
    window.addEventListener('keydown', k);
    lenis?.stop();
    let alive = true, check;
    loadYT().then((YT) => {
      if (!alive || !host.current) return;
      player.current = new YT.Player(host.current, {
        videoId: id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { autoplay: 1, rel: 0, playsinline: 1, modestbranding: 1 },
        events: {
          onReady: (e) => {
            e.target.playVideo();
            check = setTimeout(() => {
              const st = e.target.getPlayerState?.();
              if (st !== 1 && st !== 3) { e.target.mute(); e.target.playVideo(); setMuted(true); }
            }, 900);
          },
        },
      });
    });
    return () => { alive = false; clearTimeout(check); window.removeEventListener('keydown', k); try { player.current?.destroy(); } catch {} lenis?.start(); };
  }, [id]);
  const sound = (e) => { e.stopPropagation(); const p = player.current; if (!p) return; p.unMute(); p.setVolume(100); p.playVideo(); setMuted(false); };
  return (
    <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} data-cursor="CLOSE">
      <motion.div className="lb-frame" initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, opacity: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }} onClick={(e) => e.stopPropagation()}>
        <div className="lb-host"><div ref={host} /></div>
        {muted && <button className="lb-sound mono" onClick={sound} data-cursor="SOUND">🔊 Tap for sound</button>}
      </motion.div>
      <button className="lb-close mono" onClick={onClose}>Close ✕</button>
    </motion.div>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const [play, setPlay] = useState(null);
  const [show, setShow] = useState(null);
  useEffect(() => {
    const warm = () => loadYT();
    const t = setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(warm) : warm()), 2500);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    lenis = new Lenis({ lerp: 0.18, smoothWheel: true, wheelMultiplier: 1.1 });
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);
  return (
    <>
      <AnimatePresence>{!ready && <Leader onDone={() => setReady(true)} />}</AnimatePresence>
      <Cursor />
      <Hud />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Reels />
        <Numbers />
        <Method />
        <Channels onPlay={setPlay} />
        <Design onOpen={setShow} />
        <CaseStudy c={cases.applyn} index={7} onPlay={setPlay} light />
        <CaseStudy c={cases.krutiai} index={8} onPlay={setPlay} />
        <Timeline />
        <Contact />
      </main>
      <AnimatePresence>{play && <Lightbox id={play} onClose={() => setPlay(null)} />}</AnimatePresence>
      <AnimatePresence>{show && <DesignBox p={show.p} start={show.i} onClose={() => setShow(null)} />}</AnimatePresence>
    </>
  );
}
