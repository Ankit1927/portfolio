import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { about, method, media } from './data';

const ease = [0.16, 1, 0.3, 1];

/* A section that swings into place in 3D as it enters the screen.
   kind: 'lift' (rises off the desk), 'drop' (hinges down from the top), 'push' (comes out of the depth) */
export function Fold({ id, className = '', kind = 'lift', children }) {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 30%'] });
  const cfg = {
    lift: { rx: [38, 0], z: [-260, 0], o: '50% 100%' },
    drop: { rx: [-30, 0], z: [-200, 0], o: '50% 0%' },
    push: { rx: [0, 0], z: [-700, 0], o: '50% 50%' },
  }[kind];
  const rotateX = useTransform(scrollYProgress, [0, 1], cfg.rx);
  const z = useTransform(scrollYProgress, [0, 1], cfg.z);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [0.25, 1]);
  return (
    <section id={id} ref={ref} className={`fold ${className}`}>
      <motion.div className="fold-inner" style={{ rotateX, z, opacity, transformOrigin: cfg.o }}>{children}</motion.div>
    </section>
  );
}

/* ---------- About: the story, one line at a time, lit up by scroll ---------- */
function Line({ text, progress, range, big }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const z = useTransform(progress, range, [-90, 0]);
  return <motion.p className={big ? 'ab-big' : 'ab-line'} style={{ opacity, z }}>{text}</motion.p>;
}

export function About() {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const n = about.lines.length;
  return (
    <section id="about" className="about" ref={ref}>
      <span className="mono chap">01 / About</span>
      <div className="ab-grid">
        <div className="ab-story">
          {about.lines.map((l, i) => (
            <Line key={i} text={l} big={i === 0} progress={scrollYProgress} range={[i / (n + 1), (i + 0.8) / (n + 1)]} />
          ))}
        </div>
        <aside className="ab-side">
          <div className="ab-facts">
            {about.facts.map(([k, v], i) => (
              <motion.div key={k} className="ab-fact" initial={{ opacity: 0, rotateX: -70 }} whileInView={{ opacity: 1, rotateX: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.9, delay: i * 0.08, ease }}>
                <span className="mono">{k}</span><b>{v}</b>
              </motion.div>
            ))}
          </div>
        </aside>
      </div>
      <div className="offer">
        {about.offer.map((o, i) => (
          <motion.div key={o.k} className="offer-col" initial={{ opacity: 0, y: 60, rotateY: -25 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1, delay: i * 0.1, ease }}>
            <span className="offer-k">{o.k}</span>
            <p>{o.v}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Method: fly through the six steps ---------- */
function Step({ s, i, progress, total }) {
  const gap = 1 / total;
  const at = i * gap; // when this step is in front of the camera
  const z = useTransform(progress, [at - gap * 2.2, at, at + gap * 0.6], [-1800, 0, 420]);
  const opacity = useTransform(progress, [at - gap * 2.2, at - gap * 0.9, at - gap * 0.15, at + gap * 0.2, at + gap * 0.5], [0, 0.4, 1, 1, 0]);
  const side = i % 2 ? 1 : -1;
  const x = useTransform(progress, [at - gap * 2.2, at], [side * 340, 0]);
  const rotateY = useTransform(progress, [at - gap * 2.2, at, at + gap * 0.6], [side * -24, 0, side * 12]);
  return (
    <motion.article className="step" style={{ z, opacity, x, rotateY }}>
      <span className="step-n">{s.n}</span>
      <div>
        <h3>{s.t}</h3>
        <p>{s.d}</p>
        <span className="mono step-tools">{s.tools}</span>
      </div>
    </motion.article>
  );
}

export function Method() {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useTransform(scrollYProgress, [0.04, 0.96], [0, 1 - 1 / method.length]);
  const [cur, setCur] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setCur(Math.min(method.length - 1, Math.round(v * method.length))));
  return (
    <section id="method" className="method" ref={ref}>
      <div className="method-sticky">
        <div className="method-head">
          <span className="mono chap">04 / Method</span>
          <h2>How a video<span className="serif"> gets made</span></h2>
        </div>
        <div className="tunnel">
          <div className="tunnel-floor" />
          {method.map((s, i) => <Step key={s.n} s={s} i={i} progress={p} total={method.length} />)}
        </div>
        <div className="method-dots mono">
          {method.map((s, i) => <span key={s.n} className={i === cur ? 'on' : ''}>{s.n}</span>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- Case studies ---------- */
const FORM = [
  ['Full name', 'Priya Sharma'],
  ['Father’s name', 'Rajesh Sharma'],
  ['Date of birth', '12/08/1998'],
  ['Mobile number', '98XXXXXX34'],
  ['Qualification', 'Graduate'],
  ['City', 'Jaipur'],
];

function ApplyNDemo({ progress }) {
  const [filled, setFilled] = useState(0);
  const [phase, setPhase] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    setFilled(Math.max(0, Math.min(FORM.length, Math.floor((v - 0.3) / 0.035))));
    setPhase(v);
  });
  return (
    <div className="dev browser">
      <div className="dev-bar"><i /><i /><i /><span className="mono">careers.sunrise-demo.in/apply</span></div>
      <div className="dev-body">
        <div className="form">
          <b className="form-title">Job application form</b>
          <small className="form-sub">Sunrise Careers · Recruitment 2026</small>
          {FORM.map(([k, v], i) => (
            <label key={k} className={i < filled ? 'f on' : 'f'}>
              <span>{k}</span>
              <em>{i < filled ? v : ''}{i === filled && phase > 0.28 && phase < 0.55 && <u className="caret" />}</em>
            </label>
          ))}
          <div className={`captcha ${phase > 0.5 ? 'show' : ''}`}><span>CAPTCHA</span><em>{phase > 0.58 ? '7KQ2M' : ''}</em><small>typed by you</small></div>
          <button className={`submit ${phase > 0.78 ? 'ok' : ''}`}>{phase > 0.78 ? 'Checked ✓ Submit' : 'Submit'}</button>
        </div>
        <div className="panel">
          <span className="mono panel-h">ApplyN AutoFill</span>
          <div className="cust on"><b>Priya Sharma</b><small>98XXXXXX34</small></div>
          <div className="cust"><b>Rahul</b></div>
          <div className="cust"><b>Neha</b></div>
          <div className="fill-btn">AutoFill</div>
          <div className="mono count">{filled} of {FORM.length} filled</div>
          <div className="bar"><i style={{ width: `${(filled / FORM.length) * 100}%` }} /></div>
        </div>
      </div>
    </div>
  );
}

const WORDS = [
  { en: 'bharat', hi: 'भारत' },
  { en: 'karyalay', hi: 'कार्यालय' },
  { en: 'adhikari', hi: 'अधिकारी' },
  { en: 'aadesh', hi: 'आदेश' },
];
const SUGG = ['कार्यालय', 'कार्यालयों', 'कार्यालयी', 'कार्य', 'कारण'];

function KrutiDemo({ progress }) {
  const [v, setV] = useState(0);
  useMotionValueEvent(progress, 'change', setV);
  // 0.22 → 0.8 types four words
  const t = Math.max(0, Math.min(1, (v - 0.22) / 0.58)) * WORDS.length;
  const done = Math.floor(t);
  const cur = WORDS[done];
  const partial = cur ? cur.en.slice(0, Math.ceil((t - done) * cur.en.length)) : '';
  return (
    <div className="dev word">
      <div className="dev-bar"><i /><i /><i /><span className="mono">Aadesh.docx — Word</span><span className={`hindi-on mono ${v > 0.2 ? 'on' : ''}`}>KrutiAI · Hindi {v > 0.2 ? 'ON' : 'OFF'}</span></div>
      <div className="ribbon mono"><span>Kruti Dev 010</span><span>16</span><b>B</b><i>I</i><u>U</u></div>
      <div className="page">
        <p className="doc">
          {WORDS.slice(0, done).map((w) => <span key={w.en} className="hi">{w.hi} </span>)}
          {cur && <span className="typing">{partial}<u className="caret" /></span>}
        </p>
        {cur && partial && (
          <div className="sugg">
            {(done === 1 ? SUGG : [cur.hi, ...SUGG.slice(1, 4)]).map((s, i) => <span key={s} className={i === 0 ? 'on' : ''}><small>{i + 1}</small>{s}</span>)}
          </div>
        )}
        <div className="keys mono"><span>You type</span><b>{cur ? partial || '…' : 'done'}</b><span>Word gets</span><b className="hi">{cur ? cur.hi : 'भारत कार्यालय अधिकारी आदेश'}</b></div>
      </div>
    </div>
  );
}

export function CaseStudy({ c, index, onPlay, light }) {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [ph, setPh] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setPh(Math.min(3, Math.floor(v * 4.0001))));
  const rotateY = useTransform(scrollYProgress, [0, 0.35, 0.8, 1], [-32, -8, 6, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.35, 1], [22, 6, 0]);
  const z = useTransform(scrollYProgress, [0, 0.35, 1], [-320, 0, 40]);
  const y = useTransform(scrollYProgress, [0, 0.35], [120, 0]);
  const shadowX = useTransform(scrollYProgress, [0, 1], [70, -20]);
  const shadow = useTransform(shadowX, (s) => `${s}px 70px 120px rgba(0,0,0,${light ? 0.28 : 0.6})`);
  const Demo = c.id === 'applyn' ? ApplyNDemo : KrutiDemo;
  const P = c.phases[ph];
  return (
    <section id={c.id} className={`case ${light ? 'light' : ''}`} ref={ref}>
      <div className="case-sticky">
        <div className="case-copy">
          <span className="mono chap">{String(index).padStart(2, '0')} / Built with AI · {c.kind}</span>
          <h2 className="case-name">{c.name}</h2>
          <p className="case-tag serif">{c.tagline}</p>
          <div className="phase-tabs mono">
            {c.phases.map((p, i) => <span key={p.k} className={i === ph ? 'on' : i < ph ? 'past' : ''}><i />{p.k}</span>)}
          </div>
          <div className="phase-box">
            <AnimatePresence mode="wait">
              <motion.div key={ph} initial={{ opacity: 0, y: 26, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -18, rotateX: 30 }} transition={{ duration: 0.5, ease }}>
                <h3>{P.h}</h3>
                <p>{P.p}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="case-facts">
            {c.facts.map(([n, l]) => <div key={l}><b>{n}</b><span className="mono">{l}</span></div>)}
          </div>
          <div className="case-links">
            <button className="watch" onClick={() => onPlay(c.video)} data-cursor="PLAY"><img src={media(`yt/${c.video}.jpg`)} alt="" /><span>▶ Watch the demo</span></button>
            {c.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer" data-cursor="OPEN">{l.label} ↗</a>)}
          </div>
        </div>
        <div className="case-stage">
          <motion.div className="case-device" style={{ rotateY, rotateX, z, y, boxShadow: shadow }}>
            <Demo progress={scrollYProgress} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* Curves the reel track: cards bend away and sink back the further they are from the centre. */
export function useCoverflow(slots, mv) {
  const update = () => {
    const vw = window.innerWidth;
    if (vw <= 900) { slots.current.forEach((el) => el && (el.firstChild.style.transform = '')); return; }
    slots.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.max(-1.6, Math.min(1.6, (r.left + r.width / 2 - vw * 0.58) / (vw * 0.5)));
      el.firstChild.style.transform = `translateZ(${-140 - Math.abs(d) * 240}px) rotateY(${-d * 32}deg) translateY(${d * d * 30 - 20}px)`;
    });
  };
  useMotionValueEvent(mv, 'change', update);
  return update;
}
