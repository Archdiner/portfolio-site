import { useState, useEffect, useRef } from 'react';
import { Mail, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import projectsData from './data/projects.json';
import repoMeta from './data/repo-meta.json';

// --- content --------------------------------------------------------------

const careerTimeline = [
  { year: 'Jun 2026 – Present', role: 'Founder & CTO', company: 'Zybit', logo: '/logos/zybit.png', mark: 'Z', companyUrl: 'https://getzybit.com', desc: <>Voice AI for dentists, live in 3 clinics. Part of <a href="https://www.elabstartup.com/2027-companies/" target="_blank" rel="noopener noreferrer" className="text-blood link-ul">eLab</a> F26</> },
  { year: 'Sep 2025 – Present', role: 'Vice President', company: 'Generative AI at Cornell', logo: '/logos/genai.svg', mark: 'GA', companyUrl: 'https://cornellgenai.dev', desc: 'Leading LLM projects.' },
  { year: 'Sep 2025 – Present', role: 'Engineering Subteam', company: 'Cornell Blockchain', logo: '/logos/cornellblockchain.png', mark: 'CB', companyUrl: 'https://cornellblockchain.org', desc: 'Building on-chain projects.' },
  { year: 'Dec 2025 – Jul 2026', role: 'Student Ambassador', company: 'Akash Network', logo: '/logos/akash.svg', mark: 'AK', companyUrl: 'https://akash.network', desc: 'Researching decentralized compute.' },
  { year: 'Jun – Jul 2024', role: 'AI Engineer Intern', company: 'RIIG / HOOTL', logo: '/logos/riig.png', mark: 'R', companyUrl: 'https://www.riigtech.com', desc: 'Built AI for financial regulation.' },
];

const awards = [
  { title: 'CERN Beamline for Schools', note: 'Team Aurora, shortlisted: top 49 of 461 (78 countries)', year: '2024', href: 'https://beamlineforschools.cern/wp-content/uploads/2025/12/BL4S_all-winners_2024_final-1.pdf' },
  { title: 'Global Solana Student Hackathon', note: '3rd place, with CommitMint' },
  { title: 'British Online Physics Olympiad', note: 'Gold award' },
  { title: 'Perse Coding Challenge', note: 'Finalist' },
  { title: 'Bebras Challenge', note: 'High Distinction, twice' },
];

const reading = [
  { title: 'The Alchemist', author: 'Paulo Coelho', cover: '/books/alchemist.jpg' },
  { title: 'The Picture of Dorian Gray', author: 'Oscar Wilde', cover: '/books/dorian-gray.jpg' },
  { title: 'Kafka on the Shore', author: 'Haruki Murakami', cover: '/books/kafka-shore.jpg' },
  { title: 'The Count of Monte Cristo', author: 'Alexandre Dumas', cover: '/books/monte-cristo.jpg' },
  { title: 'The Kite Runner', author: 'Khaled Hosseini', cover: '/books/kite-runner.jpg' },
  { title: 'Down and Out in Paris and London', author: 'George Orwell', cover: '/books/down-and-out.jpg' },
  { title: 'King Lear', author: 'William Shakespeare', cover: '/books/king-lear.jpg' },
  { title: 'Life 3.0', author: 'Max Tegmark', cover: '/books/life-3.jpg' },
  { title: 'Twenty Thousand Leagues Under the Sea', author: 'Jules Verne', cover: '/books/20000-leagues.jpg' },
];

// --- helpers --------------------------------------------------------------

function timeAgo(iso) {
  if (!iso) return null;
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return null;
  const days = Math.floor((Date.now() - then) / 86_400_000);
  if (days <= 1) return 'today';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}
const projects = projectsData.map((p) => {
  const meta = p.repo ? repoMeta[p.repo] : null;
  return { ...p, stars: meta?.stars ?? null, updated: timeAgo(meta?.pushedAt) };
});

/* eslint-disable react/prop-types */
const CONTACTS = [
  { label: 'GitHub', href: 'https://github.com/Archdiner' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/asad-rizvi-02a1782a2/' },
  // { label: 'Résumé', href: '/Rizvi_Asad_Resume.pdf' }, // hidden for now
  { label: 'X', href: 'https://x.com/carne_asado' },
];

// Logos sit bare, app-icon style: each file carries its own tile or transparent mark.
const OrgLogo = ({ logo, mark }) => {
  const [failed, setFailed] = useState(false);
  if (failed || !logo) {
    return <div className="w-11 h-11 shrink-0 rounded-[10px] bg-faint border border-line flex items-center justify-center font-mono text-[12px] font-semibold text-blood">{mark}</div>;
  }
  return <img src={logo} alt="" className="w-11 h-11 shrink-0 rounded-[10px] object-contain" onError={() => setFailed(true)} />;
};

const SectionHead = ({ title, id }) => (
  <h2 id={id} className="mb-8 font-display text-2xl md:text-[28px] font-semibold tracking-tight">{title}</h2>
);

// external text link with a small rising arrow
const NavLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer"
    className="group inline-flex items-center gap-1 text-[14px] text-ink/80 hover:text-blood transition-colors">
    <span className="link-ul">{children}</span>
    <ArrowUpRight size={13} className="text-muted group-hover:text-blood transition-colors" />
  </a>
);


const ReadingCarousel = () => {
  const [idx, setIdx] = useState(0);
  const n = reading.length;
  useEffect(() => {
    reading.forEach((b) => { const im = new Image(); im.src = b.cover; });
  }, []);
  const at = (o) => reading[((idx + o) % n + n) % n];
  const go = (d) => setIdx((i) => ((i + d) % n + n) % n);
  const center = at(0);
  return (
    <div className="select-none">
      <div className="flex items-center justify-center gap-2 sm:gap-6 h-[220px] sm:h-[268px]">
        <button aria-label="Previous" onClick={() => go(-1)} className="p-1.5 sm:p-2 border border-line hover:border-blood hover:text-blood transition-colors shrink-0"><ChevronLeft size={18} /></button>
        {[-1, 0, 1].map((o) => {
          const b = at(o);
          const isCenter = o === 0;
          return (
            <button
              key={o}
              aria-label={isCenter ? b.title : `Go to ${b.title}`}
              onClick={() => !isCenter && go(o)}
              className={`shrink-0 transition-opacity duration-300 ${isCenter ? '' : 'opacity-35 hover:opacity-70 cursor-pointer'}`}
            >
              <img src={b.cover} alt={b.title} draggable="false" className={`${isCenter ? 'w-28 sm:w-40' : 'w-16 sm:w-24'} aspect-[2/3] object-cover border border-line shadow-[0_10px_30px_rgba(0,0,0,0.18)]`} />
            </button>
          );
        })}
        <button aria-label="Next" onClick={() => go(1)} className="p-1.5 sm:p-2 border border-line hover:border-blood hover:text-blood transition-colors shrink-0"><ChevronRight size={18} /></button>
      </div>
      <div className="h-14 mt-4 flex flex-col items-center justify-start text-center px-4">
        <p className="font-display font-semibold text-[16px] leading-tight">{center.title}</p>
        <p className="text-[13px] text-muted mt-1">{center.author}</p>
      </div>
    </div>
  );
};

// --- project cards --------------------------------------------------------

// Hover (or, on touch screens, scrolling into view) plays a demo over the still.
// Some browsers refuse to start any video, muted or not, until the visitor has clicked
// (Safari's "Never Auto-Play", Low Power Mode, Firefox's "Block Audio and Video").
// Animated images are exempt, so one tiny probe on load decides: video where the
// browser allows it, animated WebP where it does not. A refused play() also falls back.
let autoplayProbe;
const canAutoplay = () => {
  autoplayProbe ||= new Promise((resolve) => {
    const v = document.createElement('video');
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.src = '/demos/cu25.mp4';
    const t = setTimeout(() => resolve(true), 3000);
    const p = v.play();
    if (!p) { clearTimeout(t); resolve(false); return; }
    p.then(() => { clearTimeout(t); v.pause(); resolve(true); })
      .catch(() => { clearTimeout(t); resolve(false); });
  });
  return autoplayProbe;
};

const ProjectCard = ({ p }) => {
  const href = p.projectLink || p.githubLink;
  const Wrap = href ? 'a' : 'div';
  const vid = useRef(null);
  const box = useRef(null);
  const want = useRef(false);
  const [mode, setMode] = useState(null); // null until probed, then 'video' or 'anim'
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false); // demo frames are showing
  const [round, setRound] = useState(0); // remounts the animated image so it starts over
  const demo = Boolean(p.video);

  useEffect(() => {
    if (!demo) return;
    let live = true;
    canAutoplay().then((ok) => live && setMode(ok ? 'video' : 'anim'));
    return () => { live = false; };
  }, [demo]);

  const start = () => {
    want.current = true;
    if (mode === 'anim') { setRound((r) => r + 1); return; }
    const v = vid.current;
    if (!v) return;
    v.muted = true;
    const pr = v.play();
    if (pr) pr.catch(() => { if (want.current) { setMode('anim'); setRound((r) => r + 1); } });
  };
  const end = () => {
    want.current = false;
    setActive(false);
    setRound(0);
    const v = vid.current;
    if (v) { v.pause(); v.currentTime = 0; }
  };

  // video: reveal only once time is moving
  useEffect(() => {
    const v = vid.current;
    if (mode !== 'video' || !v) return undefined;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    const tick = () => { if (!want.current) v.pause(); else if (v.currentTime > 0.05) setActive(true); };
    v.addEventListener('timeupdate', tick);
    return () => v.removeEventListener('timeupdate', tick);
  }, [mode]);

  // load the demo as the card nears the viewport; touch screens play it in view
  useEffect(() => {
    if (!demo || !box.current) return undefined;
    const touch = !window.matchMedia('(hover: hover)').matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setNear(true);
      if (touch) (e.intersectionRatio > 0.6 ? start : end)();
    }, { rootMargin: '400px 0px', threshold: [0, 0.6] });
    io.observe(box.current);
    return () => io.disconnect();
  });

  const anim = p.video ? p.video.replace(/\.mp4$/, '.webp') : null;

  // warm the animated image into the cache without decoding it on the page
  useEffect(() => {
    if (mode === 'anim' && near && anim) new Image().src = anim;
  }, [mode, near, anim]);

  return (
    <Wrap
      {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group block"
      onMouseEnter={demo ? start : undefined}
      onMouseLeave={demo ? end : undefined}
    >
      {p.image && (
        <div ref={box} className="relative aspect-[16/10] overflow-hidden bg-faint border border-line">
          {demo && mode === 'video' && (
            <video
              ref={vid}
              src={p.video}
              muted
              loop
              playsInline
              preload={near ? 'auto' : 'metadata'}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          )}
          {demo && mode === 'anim' && round > 0 && (
            <img key={round} data-anim src={anim} alt="" aria-hidden="true" decoding="async"
              onLoad={() => { if (want.current) setActive(true); }}
              className="absolute inset-0 w-full h-full object-cover object-top" />
          )}
          <img src={p.image} alt={p.title} style={p.imagePos ? { objectPosition: p.imagePos } : undefined}
            className={`relative w-full h-full object-cover object-top group-hover:scale-[1.03] transition-[opacity,transform] duration-500 ${active ? 'opacity-0' : 'opacity-100'}`} />
        </div>
      )}
      <div className={`${p.image ? 'mt-3' : ''} flex items-baseline justify-between gap-2`}>
        <h3 className="font-display font-semibold text-lg leading-tight group-hover:text-blood transition-colors">{p.title}</h3>
      </div>
      <p className="mt-1.5 text-[14px] leading-snug text-ink/75">{p.blurb}</p>
    </Wrap>
  );
};

// --- page -----------------------------------------------------------------

const App = () => (
  <div className="bg-paper text-ink min-h-screen">

    <div className="max-w-2xl mx-auto px-6 pb-16">

      {/* Hero */}
      <section className="pt-14 md:pt-16 pb-12">
        <div className="flex items-center gap-5">
          <img src="/portrait-2026.jpg" alt="Asad Rizvi" className="w-32 h-32 md:w-40 md:h-40 rounded-xl object-cover shrink-0 border border-line" />
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-semibold leading-[0.95] tracking-tight">Asad Rizvi</h1>
            <p className="mt-2 font-display text-xl md:text-[22px] text-ink/85 leading-snug">
              CS at Cornell, from Bahrain. Founder of{' '}
              <a href="https://getzybit.com" target="_blank" rel="noopener noreferrer" className="text-blood link-ul">Zybit</a>.
            </p>
          </div>
        </div>
        <p className="mt-7 text-[17px] leading-relaxed text-ink/80">
          I like making things people actually use every day, that take out friction and make
          everyday experiences a little more human.
        </p>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/70">
          I also played bass in jazz band, do some boxing, and peaked at top&nbsp;50 in competitive Pok&eacute;mon VGC.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="mailto:sar367@cornell.edu" className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-blood">
            <Mail size={15} /> <span className="link-ul">sar367@cornell.edu</span>
          </a>
          <a href="/writing/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[14px] text-ink/80 hover:text-blood transition-colors">
            <span className="link-ul">Writing</span>
          </a>
          {CONTACTS.map(({ label, href }) => (
            <NavLink key={label} href={href}>{label}</NavLink>
          ))}
        </div>
      </section>

      {/* Home */}
      <figure className="pb-12">
        <img src="/jarada.jpg" alt="A boat at sunset off Jarada Island, Bahrain" loading="lazy"
          className="w-full aspect-[4/3] sm:aspect-[16/10] object-cover object-[center_45%] border border-line" />
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 font-mono text-[11px] text-muted">
          <span>Jarada Island, Bahrain</span>
          <span>home</span>
        </figcaption>
      </figure>

      {/* Work */}
      <section className="py-10">
        <SectionHead title="Selected work" id="work" />
        <a href="/writing/where-voice-systems-break/" target="_blank" rel="noopener noreferrer" className="group block mb-8">
          <img src="/writing/ears-not-weights-spec.jpg" alt="" width="1120" height="160"
            className="w-full h-16 object-cover rounded-lg" />
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <h3 className="font-display font-semibold text-lg leading-tight group-hover:text-blood transition-colors">Where Voice Systems Break Beyond English</h3>
            <span className="font-mono text-[11px] text-muted shrink-0">Dec 2026</span>
          </div>
          <p className="mt-1.5 text-[14px] leading-snug text-ink/75">Testing a 2B speech model on Arabic, Urdu, and mixed-language tool calling -- and what it will take to make voice agents work globally.</p>
        </a>
        <a href="/writing/what-do-sounds-say/" target="_blank" rel="noopener noreferrer" className="group block mb-10">
          <img src="/writing/what-do-sounds-say/assets/kettle-spec.jpg" alt="" width="1120" height="160"
            className="w-full h-16 object-cover rounded-lg" />
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <h3 className="font-display font-semibold text-lg leading-tight group-hover:text-blood transition-colors">What Do Sounds Say?</h3>
            <span className="font-mono text-[11px] text-muted shrink-0">Nov 2026</span>
          </div>
          <p className="mt-1.5 text-[14px] leading-snug text-ink/75">An exploration into why LLMs suck at hearing.</p>
        </a>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-9 sm:gap-y-10">
          {projects.map((p, i) => <ProjectCard key={i} p={p} />)}
        </div>
      </section>

      {/* Experience */}
      <section className="py-10">
        <SectionHead title="Where I've worked" id="experience" />
        <div className="space-y-7">
          {careerTimeline.map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <a href={item.companyUrl} target="_blank" rel="noopener noreferrer" className="shrink-0" aria-label={item.company}>
                <OrgLogo logo={item.logo} mark={item.mark} />
              </a>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-4">
                  <a href={item.companyUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[17px] leading-tight hover:text-blood transition-colors">{item.company}</a>
                  <span className="hidden sm:block font-mono text-[11px] text-muted tabular-nums whitespace-nowrap">{item.year}</span>
                </div>
                <p className="text-[15px] text-ink/70 leading-snug mt-0.5">{item.role}</p>
                <p className="sm:hidden font-mono text-[11px] text-muted mt-1">{item.year}</p>
                <p className="text-[13.5px] text-ink/55 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="py-10">
        <SectionHead title="Awards" id="awards" />
        <ul className="space-y-4">
          {awards.map((a) => {
            const Title = a.href ? 'a' : 'span';
            return (
              <li key={a.title} className="grid grid-cols-[1fr,auto] gap-x-4 items-baseline">
                <div>
                  <Title {...(a.href ? { href: a.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`font-semibold text-[16px] ${a.href ? 'link-ul hover:text-blood transition-colors' : ''}`}>{a.title}</Title>
                  <p className="text-[14px] text-ink/70 mt-0.5 leading-relaxed">{a.note}</p>
                </div>
                <span className="font-mono text-[11px] text-muted tabular-nums">{a.year}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Reading */}
      <section className="py-10">
        <SectionHead title="On the shelf" id="reading" />
        <ReadingCarousel />
      </section>
    </div>

  </div>
);

export default App;
