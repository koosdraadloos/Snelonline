import { useEffect, useRef, useState } from 'react';
import FlyingHero from './FlyingHero';
import { Menu, X, Pause, Play, RotateCcw, Mail, ExternalLink } from 'lucide-react';

const B = import.meta.env.BASE_URL;
const asset = (n: string) => `${B}brand/${n}`;
const SITE = 'https://www.snel-online.nu';
const MAIL = 'mailto:info@kiwiwebgroep.nl?subject=Offerte%20aanvragen';

type P = [number, number][];
const LAND: P[] = [
  [[-168,66],[-156,71],[-125,70],[-95,72],[-80,68],[-62,60],[-55,50],[-67,44],[-76,35],[-81,25],[-97,26],[-97,18],[-88,16],[-83,9],[-78,8],[-85,12],[-105,20],[-112,30],[-117,32],[-124,40],[-124,48],[-135,58],[-150,60],[-165,60]],
  [[-78,8],[-62,10],[-50,0],[-35,-6],[-40,-22],[-48,-28],[-58,-38],[-65,-42],[-68,-52],[-74,-50],[-72,-30],[-70,-18],[-81,-5]],
  [[-55,60],[-45,60],[-20,70],[-20,82],[-60,82],[-70,76]],
  [[-10,36],[-9,43],[-2,48],[5,52],[10,57],[20,60],[28,70],[60,69],[90,76],[140,72],[180,67],[165,60],[140,52],[130,42],[122,38],[122,30],[110,20],[106,10],[100,2],[98,15],[90,22],[80,10],[72,20],[58,25],[50,30],[35,35],[28,41],[22,37],[12,38],[3,43]],
  [[-17,21],[-6,35],[10,37],[32,31],[43,12],[51,12],[40,-3],[40,-15],[33,-26],[20,-35],[12,-18],[9,-1],[-8,4],[-17,14]],
  [[35,30],[50,30],[57,24],[52,16],[43,13],[35,28]],
  [[114,-22],[122,-18],[136,-12],[142,-11],[153,-27],[146,-39],[135,-34],[115,-34]],
];

function Globe({ running, runKey }: { running: boolean; runKey: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const lon = useRef(-20);
  const run = useRef(running);
  run.current = running;
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    const S = 700;
    c.width = c.height = S;
    const R = S / 2 - 4;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, S, S);
      ctx.fillStyle = '#ffffff22';
      ctx.beginPath(); ctx.arc(S / 2, S / 2, R, 0, 7); ctx.fill();
      ctx.strokeStyle = '#ffffff55'; ctx.lineWidth = 1.5;
      const l0 = (lon.current * Math.PI) / 180;
      const proj = (lo: number, la: number) => {
        const a = (lo * Math.PI) / 180 - l0, b = (la * Math.PI) / 180;
        const x = Math.cos(b) * Math.sin(a), y = Math.sin(b), z = Math.cos(b) * Math.cos(a);
        let px = x, py = y;
        if (z < 0) { const m = Math.hypot(x, y) || 1; px = x / m; py = y / m; }
        return [S / 2 + px * R, S / 2 - py * R] as const;
      };
      for (let la = -60; la <= 60; la += 30) {
        ctx.beginPath();
        let pen = false;
        for (let lo = -180; lo <= 180; lo += 5) {
          const a = (lo * Math.PI) / 180 - l0 + (lon.current * Math.PI) / 180 * 0;
          const vis = Math.cos((la * Math.PI) / 180) * Math.cos(((lo + lon.current) * Math.PI) / 180 - l0 * 0 - 0 * a) > -2;
          void vis;
          const [x, y] = proj(lo, la);
          const z = Math.cos((la * Math.PI) / 180) * Math.cos(((lo * Math.PI) / 180) - l0);
          if (z > 0) { pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; } else pen = false;
        }
        ctx.stroke();
      }
      ctx.fillStyle = '#ffffffd9'; ctx.strokeStyle = '#2fa84f'; ctx.lineWidth = 3;
      ctx.fillStyle = '#7ddc8f';
      LAND.forEach((poly) => {
        ctx.beginPath();
        poly.forEach(([lo, la], i) => {
          const [x, y] = proj(lo, la);
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        });
        ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      if (run.current && !still) lon.current += 0.12;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [runKey]);
  return <canvas ref={ref} aria-hidden="true" />;
}

const features: [string, string, string][] = [
  ['seo.png', 'SEO geoptimaliseerd', 'Snel goed vindbaar in Google'],
  ['responsive.png', 'Mobielvriendelijk', 'Optimaal op mobiel, tablet en pc'],
  ['pages.png', "Onbeperkt pagina's", 'Maak zoveel pagina\'s aan als je wilt'],
  ['support.png', 'Hulp & advies', 'Wij staan altijd voor je klaar'],
  ['designs.png', 'Tientallen designs', 'Keuze uit professionele door ons gemaakte ontwerpen'],
  ['socialmedia.png', 'Social media', 'Wij koppelen je website aan al je social media'],
  ['ssl.png', 'SSL certificaat', 'Een veiligere en beter vindbare website'],
  ['languages.png', 'Meerdere talen', ''],
  ['fill.png', 'Inclusief vullen', 'Wij vullen de eerste 5 pagina\'s voor je'],
  ['analytics.png', 'Google Analytics', ''],
  ['modules.png', '20+ modules', ''],
  ['cms.png', 'CMS systeem', ''],
];
const work: [string, string][] = [
  ['onderdebrug.png', 'Onder de Brug'], ['eagledrone.png', 'Eagle Drone'],
  ['powershop.png', 'Your Powershop'], ['murphys.png', "Brasserie Murphy's"],
];
const nav = [['#aanbod', 'Aanbod'], ['#waarom', 'Waarom Snel Online?'], ['#designs', 'Designs'], ['#klanten', 'Klanten'], ['#contact', 'Contact']];

export default function App() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(true);
  const [runKey, setRunKey] = useState(0);
  return (
    <div className={running ? '' : 'paused'}>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b-4 border-[var(--sky)]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#top" data-testid="link-logo"><img src={asset('logo.svg')} alt="Snel-online.nu" className="h-10" /></a>
          <nav className="hidden md:flex gap-6 text-sm font-semibold" aria-label="Hoofdmenu">
            {nav.map(([h, t]) => <a key={h} href={h} className="hover:text-[var(--sky-deep)]" data-testid={`link-nav-${h.slice(1)}`}>{t}</a>)}
          </nav>
          <a href={MAIL} className="btn btn-red !py-2 !px-4 hidden md:inline-flex" data-testid="button-offerte-nav">Offerte aanvragen</a>
          <button className="md:hidden p-2" aria-label={open ? 'Menu sluiten' : 'Menu openen'} aria-expanded={open} onClick={() => setOpen(!open)} data-testid="button-menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t px-4 py-3 flex flex-col gap-3 bg-white font-semibold">
            {nav.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
            <a href={MAIL} className="btn btn-red">Offerte aanvragen</a>
          </div>
        )}
      </header>

      <section id="top" className="hero">
        <div className="globe"><Globe running={running} runKey={runKey} /></div>
        <FlyingHero running={running} runKey={runKey} />
        <div className="relative z-[2] max-w-4xl mx-auto px-4 pt-14 md:pt-20 text-center text-white">
          <h1 className="bang text-5xl sm:text-7xl md:text-8xl leading-none" style={{ textShadow: '4px 4px 0 var(--ink)' }}>Je eigen website binnen 48 uur online!</h1>
          <p className="mt-4 text-xl md:text-2xl font-semibold" style={{ textShadow: '0 2px 0 #0b2a3d99' }}>Al vanaf <span className="bang text-4xl text-yellow-300">&euro;249</span> een nieuwe website voor je bedrijf</p>
          <p className="text-sm opacity-90">Prijs excl. 21% BTW</p>
          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <a href={MAIL} className="btn btn-red" data-testid="button-offerte-hero">Offerte aanvragen</a>
            <a href="#aanbod" className="btn btn-green" data-testid="button-bekijk-aanbod">Bekijk wat je krijgt</a>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 z-[4] flex gap-2">
          <button className="btn btn-white !py-2 !px-4" onClick={() => setRunning(!running)} aria-pressed={!running} data-testid="button-toggle-animation">
            {running ? <Pause size={18} /> : <Play size={18} />}{running ? 'Pauzeer animatie' : 'Hervat animatie'}
          </button>
          <button className="btn btn-white !py-2 !px-4" onClick={() => { setRunning(true); setRunKey((k) => k + 1); }} data-testid="button-replay">
            <RotateCcw size={18} />Opnieuw
          </button>
        </div>
      </section>

      <section id="aanbod" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="bang text-4xl md:text-6xl text-[var(--sky-deep)]">Wat krijg je allemaal bij een website al vanaf &euro;249?</h2>
        <p className="mt-3 text-lg max-w-2xl">Je krijgt alles wat je nodig hebt voor een succesvolle en goed vindbare website voor je bedrijf.</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(([img, t, d], i) => (
            <div key={t} className={`card p-5 ${i % 5 === 1 ? 'lg:translate-y-4' : ''}`} data-testid={`card-feature-${i}`}>
              <img src={asset(img)} alt="" className="h-14 mb-3" />
              <h3 className="font-bold">{t}</h3>
              {d && <p className="text-sm mt-1">{d}</p>}
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm">Alle prijzen zijn exclusief 21% BTW.</p>
      </section>

      <section id="waarom" className="bg-[var(--sky)] text-white py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="bang text-5xl md:text-6xl" style={{ textShadow: '3px 3px 0 var(--ink)' }}>Waarom Snel Online?</h2>
            <h3 className="mt-6 text-xl font-bold">Makkelijk aanpassen</h3>
            <p>Pas heel eenvoudig je eigen website aan.</p>
            <h3 className="mt-4 text-xl font-bold">Persoonlijk contact</h3>
            <p>Korte lijnen, geen gedoe.</p>
            <a href={MAIL} className="btn btn-red mt-6" data-testid="button-offerte-waarom">Offerte aanvragen</a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={asset('milaan_cms.jpg')} alt="Het CMS van Snel Online" className="rounded-2xl border-4 border-[var(--ink)] w-full h-full object-cover" />
            <img src={asset('persoonlijk_contact.jpg')} alt="Persoonlijk contact" className="rounded-2xl border-4 border-[var(--ink)] w-full h-full object-cover mt-8" />
          </div>
        </div>
      </section>

      <section id="maatwerk" className="max-w-6xl mx-auto px-4 py-20" aria-labelledby="maatwerk-title">
        <h2 id="maatwerk-title" className="bang text-4xl md:text-6xl text-[var(--sky-deep)]">Ook voor maatwerk staan onze specialisten klaar</h2>
        <p className="mt-4 text-lg max-w-3xl">Van maatwerk webapplicaties tot AI-integraties: ons team van specialisten kan je meteen helpen. Ook bij complexe vraagstukken denken we met je mee en bouwen we een oplossing die past bij jouw bedrijf.</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <article className="card p-6">
            <img src={asset('cms.png')} alt="" className="h-14 mb-4" />
            <h3 className="text-xl font-bold">Maatwerk webapplicaties</h3>
            <p className="mt-3 text-sm leading-relaxed">Een standaardoplossing niet genoeg? Wij ontwikkelen webapplicaties op maat, afgestemd op jouw wensen en werkprocessen.</p>
          </article>
          <article className="card p-6">
            <img src={asset('modules.png')} alt="" className="h-14 mb-4" />
            <h3 className="text-xl font-bold">AI-integraties</h3>
            <p className="mt-3 text-sm leading-relaxed">We integreren AI in je webapplicatie of bestaande systemen, zodat je slimmer kunt werken en processen kunt automatiseren.</p>
          </article>
          <article className="card p-6">
            <img src={asset('seo.png')} alt="" className="h-14 mb-4" />
            <h3 className="text-xl font-bold">SEO-tests</h3>
            <p className="mt-3 text-sm leading-relaxed">Met SEO-tests brengen we verbeterpunten voor de vindbaarheid van je website in kaart en helpen we je gericht verder.</p>
          </article>
          <article className="card p-6">
            <img src={asset('ssl.png')} alt="" className="h-14 mb-4" />
            <h3 className="text-xl font-bold">Beveiligingsaudits</h3>
            <p className="mt-3 text-sm leading-relaxed">We voeren regelmatig beveiligingsaudits uit om kwetsbaarheden op te sporen. Zo blijven we aandacht besteden aan veiligheid en krijg je de support die je verdient.</p>
          </article>
        </div>
        <div className="mt-10">
          <a href="tel:+31468502313" className="btn btn-green" data-testid="button-spreek-specialist">Spreek een specialist</a>
        </div>
      </section>

      <section id="designs" className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h2 className="bang text-4xl md:text-6xl text-[var(--sky-deep)]">Kies je favoriete design</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-8">
          <img src={asset('website-cloud.png')} alt="Website" className="h-40" />
          <img src={asset('webshop-cloud.png')} alt="Webshop" className="h-40" />
        </div>
        <a href={SITE} target="_blank" rel="noreferrer" className="btn btn-green mt-8" data-testid="link-designs-origineel">Bekijk alle designs <ExternalLink size={18} /></a>
      </section>

      <section id="klanten" className="bg-white py-20 border-y-4 border-[var(--ink)]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="bang text-4xl md:text-6xl">Wie gingen je voor</h2>
          <p className="mt-2 max-w-2xl">Al honderden tevreden klanten gingen je voor en bestelde bij ons een website of webshop.</p>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-5">
            {work.map(([img, n]) => (
              <figure key={n} className="card overflow-hidden" data-testid={`card-klant-${n}`}>
                <img src={asset(img)} alt={`Website van ${n}`} className="w-full aspect-[4/3] object-cover object-top" />
                <figcaption className="p-3 font-bold">{n}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 text-center bg-gradient-to-b from-[var(--mist)] to-[#bfe8fb]">
        <h2 className="bang text-5xl md:text-7xl text-[var(--sky-deep)]">Klaar voor de lancering?</h2>
        <address className="mt-3 text-lg not-italic">
          Rijksweg Noord 135<br />
          6136AA Sittard
        </address>
        <p className="mt-3 text-lg">Bel ons op <a className="underline font-bold" href="tel:+31468502313">+31468502313</a></p>
        <p className="mt-3 text-lg">Mail ons op <a className="underline font-bold" href="mailto:info@kiwiwebgroep.nl">info@kiwiwebgroep.nl</a></p>
        <div className="mt-6 flex flex-wrap gap-4 justify-center">
          <a href={MAIL} className="btn btn-red" data-testid="button-offerte-contact"><Mail size={18} />Offerte aanvragen</a>
          <a href={SITE} target="_blank" rel="noreferrer" className="btn btn-green" data-testid="link-origineel">Naar snel-online.nu <ExternalLink size={18} /></a>
        </div>
      </section>
      <footer className="bg-[var(--ink)] text-white text-sm py-6 text-center">Snel-online.nu &middot; Prijzen excl. 21% BTW</footer>
    </div>
  );
}
