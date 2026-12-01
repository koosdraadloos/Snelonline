import { useEffect, useRef } from 'react';

const IMG = `${import.meta.env.BASE_URL}brand/snel-hero.png`;

function capePath(t: number) {
  const N = 9, top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= N; i++) {
    const k = i / N;
    const x = 372 - i * 30;
    const amp = 4 + k * 26;
    const w1 = Math.sin(t * 9 - i * 0.85) * amp;
    const w2 = Math.sin(t * 9 - i * 0.85 - 0.6) * amp * 1.1;
    top.push(`${x},${(118 - k * 8 + w1).toFixed(1)}`);
    bot.push(`${x - k * 8},${(160 + k * 34 + w2).toFixed(1)}`);
  }
  return `M${top[0]} L${top.slice(1).join(' L')} L${bot.reverse().join(' L')} Z`;
}
function capeFold(t: number, off: number) {
  const pts: string[] = [];
  for (let i = 0; i <= 8; i++) {
    const k = i / 8;
    pts.push(`${372 - i * 30},${(138 + off * k * 24 + Math.sin(t * 9 - i * 0.85 - 0.3) * (4 + k * 24)).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
}

export default function FlyingHero({ running, runKey }: { running: boolean; runKey: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cape = useRef<SVGPathElement>(null);
  const f1 = useRef<SVGPathElement>(null);
  const f2 = useRef<SVGPathElement>(null);
  const legs = useRef<SVGGElement>(null);
  const run = useRef(running);
  run.current = running;

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0, raf = 0, last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (run.current && !still) t += dt;
      const el = wrap.current, host = el?.parentElement;
      if (el && host) {
        const W = host.clientWidth, H = host.clientHeight;
        const mobile = W < 700;
        const a = t * 0.55 - Math.PI / 2 + 0.4; // start lower-left-ish, visible
        const rx = W * (mobile ? 0.3 : 0.36), ry = H * (mobile ? 0.12 : 0.14);
        const cx = W / 2, cy = H * (mobile ? 0.7 : 0.66);
        const x = cx + Math.cos(a) * rx;
        const y = cy - Math.sin(a) * ry + Math.sin(a * 2) * ry * 0.25;
        const dx = -Math.sin(a) * rx, dy = -Math.cos(a) * ry;
        const dir = dx >= 0 ? 1 : -1;
        const depth = (1 - Math.sin(a)) / 2; // near when low
        const s = (mobile ? 0.55 : 0.85) * (0.75 + depth * 0.45);
        const bank = Math.max(-28, Math.min(28, Math.atan2(dy, Math.abs(dx)) * 57 * 0.6 * dir)) + Math.sin(t * 2.2) * 3;
        const ow = el.offsetWidth, oh = el.offsetHeight;
        el.style.transform = `translate(${x - ow / 2}px, ${y - oh / 2}px) scale(${s * dir}, ${s}) rotate(${bank * dir}deg)`;
        el.style.zIndex = depth < 0.25 ? '1' : '3';
        el.style.opacity = depth < 0.25 ? '.85' : '1';
      }
      cape.current?.setAttribute('d', capePath(t));
      f1.current?.setAttribute('d', capeFold(t, 0.4));
      f2.current?.setAttribute('d', capeFold(t + 0.12, 1.1));
      legs.current?.setAttribute('transform', `rotate(${Math.sin(t * 4.5) * 4} 290 160)`);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [runKey]);

  return (
    <div ref={wrap} className="sky-flyer" aria-hidden="true" data-testid="img-flying-mascot">
      <svg viewBox="0 0 620 280" width="100%" height="100%">
        <defs>
          <clipPath id="sf-face"><ellipse cx="205" cy="92" rx="78" ry="92" /></clipPath>
          <linearGradient id="sf-trail" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".9" /></linearGradient>
          <linearGradient id="sf-cape" x1="0" x2="1"><stop offset="0" stopColor="#a8141b" /><stop offset=".6" stopColor="#e5232b" /><stop offset="1" stopColor="#f0444a" /></linearGradient>
        </defs>
        <g className="sf-trails">
          <rect x="0" y="120" width="200" height="7" rx="4" fill="url(#sf-trail)" />
          <rect x="30" y="160" width="150" height="5" rx="3" fill="url(#sf-trail)" />
          <rect x="60" y="200" width="130" height="6" rx="3" fill="url(#sf-trail)" />
          <rect x="300" y="88" width="120" height="4" rx="2" fill="url(#sf-trail)" />
        </g>
        <path ref={cape} d={capePath(0)} fill="url(#sf-cape)" stroke="#7d0f14" strokeWidth="3" strokeLinejoin="round" />
        <path ref={f1} d={capeFold(0, 0.4)} fill="none" stroke="#9e1219" strokeWidth="3" strokeLinecap="round" opacity=".55" />
        <path ref={f2} d={capeFold(0, 1.1)} fill="none" stroke="#9e1219" strokeWidth="2.5" strokeLinecap="round" opacity=".4" />
        <g ref={legs}>
          <path d="M300 140 L195 128 Q182 128 182 142 L184 150 L300 166 Z" fill="#3b3f46" stroke="#1f2227" strokeWidth="3" />
          <path d="M300 152 L205 166 Q192 170 196 182 L200 188 L304 176 Z" fill="#4a4f57" stroke="#1f2227" strokeWidth="3" />
          <path d="M186 128 Q160 124 156 138 Q160 150 186 150 Z" fill="#2a2d33" />
          <path d="M198 166 Q172 168 172 182 Q180 192 202 188 Z" fill="#2a2d33" />
        </g>
        <path d="M290 132 Q340 112 395 118 Q410 140 398 168 Q340 176 292 168 Z" fill="#29a3dd" stroke="#0b2a3d" strokeWidth="3" />
        <path d="M372 122 L392 140 L378 152" fill="none" stroke="#1c7fb0" strokeWidth="3" />
        <rect x="330" y="150" width="30" height="20" rx="3" fill="#fff" stroke="#0b2a3d" strokeWidth="2" transform="rotate(-8 345 160)" />
        <path d="M388 124 Q450 108 512 104" fill="none" stroke="#0b2a3d" strokeWidth="22" strokeLinecap="round" />
        <path d="M388 124 Q450 108 512 104" fill="none" stroke="#29a3dd" strokeWidth="16" strokeLinecap="round" />
        <circle cx="526" cy="102" r="15" fill="#f7c9a6" stroke="#0b2a3d" strokeWidth="3" />
        <path d="M520 92 L534 92 M520 101 L536 101 M520 110 L533 110" stroke="#c98d6c" strokeWidth="2" />
        <g transform="translate(408 117) rotate(62 0 0) scale(.62)">
          <image href={IMG} x="0" y="0" width="333" height="421" clipPath="url(#sf-face)" transform="translate(-205 -150)" />
        </g>
      </svg>
    </div>
  );
}
