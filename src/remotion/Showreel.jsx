import { AbsoluteFill, Img, Video, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { media } from '../data';

const CLIPS = ['DcLElyoNRw3', 'DcS2Ub1NGyA', 'Dc8lYiYNRUd'];
const BEATS = [
  { at: 0, kicker: 'Reel 01 · Green Garden', line: ['From a tiny', 'flower to', '3.7M plays.'] },
  { at: 90, kicker: 'The method', line: ['Hook in', 'one second.', 'Story in thirty.'] },
  { at: 180, kicker: 'The toolkit', line: ['Google Flow,', 'ChatGPT, Claude,', 'Gemini.'] },
];
export const SHOWREEL_FRAMES = 270;

const tc = (f, fps) => {
  const s = Math.floor(f / fps);
  const ff = String(f % fps).padStart(2, '0');
  return `00:00:${String(s).padStart(2, '0')}:${ff}`;
};

function Card({ id, slot, enter }) {
  const { width, height } = useVideoConfig();
  // slot: -1 left, 0 centre, 1 right
  const cw = width * 0.42;
  const ch = cw * (16 / 9);
  const x = width / 2 - cw / 2 + slot * width * 0.3;
  const rot = slot * 7;
  const sc = slot === 0 ? 1 : 0.78;
  const z = slot === 0 ? 3 : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: height / 2 - ch / 2 + 30 + (1 - enter) * 160,
        width: cw,
        height: ch,
        transform: `rotate(${rot}deg) scale(${sc * (0.9 + 0.1 * enter)})`,
        opacity: enter,
        zIndex: z,
        borderRadius: 34,
        overflow: 'hidden',
        boxShadow: slot === 0 ? '0 40px 90px rgba(0,0,0,.55), 0 0 0 2px rgba(255,255,255,.16)' : '0 20px 50px rgba(0,0,0,.5)',
        filter: slot === 0 ? 'none' : 'saturate(.6) brightness(.55)',
        background: '#111',
      }}
    >
      <Video src={media(`reels/${id}.mp4`)} muted loop style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </div>
  );
}

export const Showreel = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const beat = frame >= 180 ? 2 : frame >= 90 ? 1 : 0;
  const local = frame - BEATS[beat].at;

  // rotate which clip sits in the centre each beat
  const order = [[1, 0, 2], [2, 1, 0], [0, 2, 1]][beat];
  const slots = [-1, 0, 1];
  const enter = spring({ frame: local, fps, config: { damping: 16, mass: 0.7 } });
  const shake = interpolate(local, [0, 6], [1, 0], { extrapolateRight: 'clamp' });

  const counter = Math.min(3.7, interpolate(frame, [8, 75], [0, 3.7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }));
  const flash = interpolate(local, [0, 3, 10], [0.0, 0.35, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: 'radial-gradient(120% 90% at 50% 30%, #1d1b17 0%, #0b0b0d 70%)', fontFamily: 'Bricolage Grotesque, sans-serif', overflow: 'hidden' }}>
      {/* ruled background */}
      <AbsoluteFill style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px)', backgroundSize: '100% 54px', transform: `translateY(${-(frame % 54)}px)` }} />

      <AbsoluteFill style={{ transform: `translateX(${shake * 18}px)` }}>
        {order.map((clip, i) => (
          <Card key={CLIPS[clip]} id={CLIPS[clip]} slot={slots[i]} enter={slots[i] === 0 ? enter : 0.4 + 0.6 * enter} />
        ))}
      </AbsoluteFill>

      {/* kinetic copy */}
      <div style={{ position: 'absolute', left: 56, top: 64, zIndex: 10, color: '#f3efe6' }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 24, letterSpacing: 3, textTransform: 'uppercase', color: '#ff4b33', opacity: interpolate(local, [0, 8], [0, 1], { extrapolateRight: 'clamp' }) }}>
          {BEATS[beat].kicker}
        </div>
        {BEATS[beat].line.map((w, i) => {
          const s = spring({ frame: local - 4 - i * 5, fps, config: { damping: 14 } });
          return (
            <div key={w} style={{ overflow: 'hidden', lineHeight: 1 }}>
              <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3, transform: `translateY(${(1 - s) * 110}%)`, textShadow: '0 6px 30px rgba(0,0,0,.6)' }}>{w}</div>
            </div>
          );
        })}
      </div>

      {/* counter */}
      <div style={{ position: 'absolute', right: 56, bottom: 120, zIndex: 10, textAlign: 'right', color: '#f3efe6' }}>
        <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 0.9, fontFamily: 'Bricolage Grotesque, sans-serif' }}>
          {counter.toFixed(1)}<span style={{ color: '#ff4b33' }}>M</span>
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 22, letterSpacing: 2, opacity: 0.7 }}>PLAYS · ONE REEL</div>
      </div>

      {/* HUD */}
      <div style={{ position: 'absolute', left: 56, right: 56, bottom: 48, zIndex: 10, display: 'flex', justifyContent: 'space-between', fontFamily: 'JetBrains Mono, monospace', fontSize: 22, color: 'rgba(243,239,230,.75)' }}>
        <span><span style={{ color: '#ff4b33', opacity: Math.floor(frame / 15) % 2 ? 1 : 0.25 }}>●</span> REC</span>
        <span>{tc(frame, fps)}</span>
      </div>
      <div style={{ position: 'absolute', left: 56, right: 56, bottom: 34, height: 3, background: 'rgba(255,255,255,.12)', zIndex: 10 }}>
        <div style={{ width: `${(frame / SHOWREEL_FRAMES) * 100}%`, height: '100%', background: '#ff4b33' }} />
      </div>
      <AbsoluteFill style={{ background: '#fff', opacity: flash, zIndex: 20, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
