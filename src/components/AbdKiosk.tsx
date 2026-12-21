import { useEffect, useRef, useState } from 'react';

// [AGENT NOTE] A working copy of the Art Beyond Dimension totem, rebuilt from the Figma screens for Elasticità.
// Every control is a real button: pick the painting, ask about it, transform it with a style or theme (or a held
// "voice" button), project it on the wall, or answer three questions to print it. The generated artworks are the
// ones in the Figma file. Sizes use container units, so the tablet scales with the column like a picture of it.
// Usage: <AbdKiosk src={(name) => url} />  where name is a file in images/abd/ (for example 'r1.jpg').

type Screen = 'start' | 'choose' | 'home' | 'ask' | 'artist' | 'futurism' | 'transform' | 'listen' | 'making' | 'result' | 'ready' | 'wall' | 'added' | 'quiz' | 'printing';

const OPTIONS = [
  { group: 'Style', label: 'Impressionism', img: 'r1.jpg' },
  { group: 'Style', label: 'Realism', img: 'r2.jpg' },
  { group: 'Style', label: 'Sculpture', img: 'r3.jpg' },
  { group: 'Style', label: 'Cubism', img: 'r4.jpg' },
  { group: 'Theme', label: 'Deep Nature', img: 'r5.jpg' },
  { group: 'Theme', label: 'Robot & Cubism', img: 'r6.jpg' },
  { group: 'Theme', label: 'Woman & City', img: 'r7.jpg' },
  { group: 'Theme', label: 'Human thinking', img: 'r8.jpg' },
];

const QUIZ = [
  { q: 'What is the name of the artist?', a: ['Van Gogh', 'Boccioni', 'Kandinsky'], right: 1 },
  { q: 'What year was the artwork created?', a: ['1902', '1912', '1922'], right: 1 },
  { q: 'What is the style of this painting?', a: ['Cubism', 'Futurism', 'Impressionism'], right: 1 },
];

const TITLES: Partial<Record<Screen, string>> = {
  home: 'Elasticità', ask: 'Select your question', artist: 'About Boccioni', futurism: 'About Futurism', transform: 'Transform the artwork',
  listen: 'Transform the artwork', result: 'Artwork', ready: 'Artwork', wall: 'Artwork', added: 'Artwork', quiz: 'Questions', printing: 'Questions',
};

const BACK: Partial<Record<Screen, Screen>> = {
  choose: 'start', home: 'choose', ask: 'home', artist: 'ask', futurism: 'ask', transform: 'home', listen: 'transform', result: 'transform', ready: 'result', wall: 'ready', quiz: 'ready',
};

const css = `
.abk { display: grid; grid-template-columns: minmax(0, 440px) minmax(0, 1fr); gap: 48px; align-items: start; }
@media (max-width: 860px) { .abk { grid-template-columns: minmax(0, 1fr); gap: 20px; } }
.abk-dev { container-type: inline-size; width: 100%; max-width: 440px; justify-self: center; }
.abk-scr { --u: calc(100cqw / 834); position: relative; aspect-ratio: 834 / 1112; overflow: hidden; border-radius: calc(var(--u) * 28); background: #17161a; color: #fff;
  font-family: 'Inter', system-ui, sans-serif; box-shadow: 0 0 0 calc(var(--u) * 14) #0c0c0d, 0 24px 60px -20px rgba(0,0,0,.45); isolation: isolate; }
.abk-scr button { font: inherit; color: inherit; cursor: pointer; }
.abk-scr button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.abk-bg { position: absolute; inset: -6%; background-size: cover; background-position: center; filter: blur(calc(var(--u) * 22)) brightness(.42); z-index: -1; transform: scale(1.05); }
.abk-bg--soft { filter: blur(calc(var(--u) * 6)) brightness(.62); }
.abk-bar { position: absolute; inset: calc(var(--u) * 47) calc(var(--u) * 48) auto; display: flex; align-items: center; justify-content: space-between; z-index: 3; }
.abk-ic { width: calc(var(--u) * 72); height: calc(var(--u) * 72); border-radius: 50%; display: grid; place-items: center; background: rgba(20,20,22,.55); border: 1px solid rgba(255,255,255,.28); padding: 0; }
.abk-ic svg { width: 40%; height: 40%; }
.abk-ic[hidden] { display: block; visibility: hidden; }
.abk-title { font-size: max(14px, calc(var(--u) * 30)); letter-spacing: .02em; text-transform: uppercase; font-weight: 400; text-align: center; }
.abk-title--b { font-weight: 800; font-size: calc(var(--u) * 40); letter-spacing: 0; }
.abk-body { position: absolute; inset: calc(var(--u) * 160) calc(var(--u) * 60) calc(var(--u) * 60); display: flex; flex-direction: column; align-items: center; }
.abk-art { width: calc(var(--u) * 380); aspect-ratio: 1; object-fit: cover; border-radius: calc(var(--u) * 8); box-shadow: 0 0 0 1px rgba(255,255,255,.22); display: block; }
.abk-art--big { width: calc(var(--u) * 480); }
.abk-pill { border: 0; border-radius: 999px; background: #f7f5ef; color: #141414 !important; font-weight: 600 !important; font-size: max(13px, calc(var(--u) * 24)) !important; padding: 0 calc(var(--u) * 40); height: max(36px, calc(var(--u) * 70)); white-space: nowrap; }
.abk-pill--dark { background: rgba(20,20,22,.7); color: #fff !important; border: 1px solid rgba(255,255,255,.3); }
.abk-pills { display: flex; gap: calc(var(--u) * 18); margin-top: auto; justify-content: center; }
.abk-chip { white-space: nowrap; border: 0; border-radius: 999px; background: #f7f5ef; color: #141414 !important; font-size: max(12px, calc(var(--u) * 19)) !important; height: max(26px, calc(var(--u) * 46)); padding: 0 calc(var(--u) * 12); width: 100%; }
.abk-chip:hover { background: #fff; }
.abk-opts { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--u) * 10) calc(var(--u) * 48); width: calc(var(--u) * 640); margin-top: calc(var(--u) * 14); }
.abk-opts h3 { font-style: italic; font-weight: 400; font-size: max(12px, calc(var(--u) * 21)); text-align: center; margin: 0 0 calc(var(--u) * 4); }
.abk-col { display: grid; gap: calc(var(--u) * 12); align-content: start; }
.abk-lead { font-weight: 700; font-size: max(13px, calc(var(--u) * 24)); text-align: center; margin: calc(var(--u) * 34) 0 calc(var(--u) * 6); }
.abk-mic { width: calc(var(--u) * 72); height: calc(var(--u) * 72); border-radius: 50%; background: #f7f5ef; color: #141414 !important; border: 0; display: grid; place-items: center; padding: 0; touch-action: none; }
.abk-mic svg { width: 44%; height: 44%; }
.abk-mic[aria-pressed="true"] { box-shadow: 0 0 0 calc(var(--u) * 10) rgba(247,245,239,.25), 0 0 0 calc(var(--u) * 22) rgba(247,245,239,.12); }
.abk-q { width: calc(var(--u) * 470); text-align: left; background: rgba(20,20,22,.72); border: 1px solid rgba(255,255,255,.25); border-radius: calc(var(--u) * 16); padding: calc(var(--u) * 30) calc(var(--u) * 24); font-weight: 600 !important; font-size: max(13px, calc(var(--u) * 23)) !important; }
.abk-q:hover { background: rgba(40,40,44,.8); }
.abk-note { font-style: italic; font-weight: 600; font-size: max(12px, calc(var(--u) * 21)); text-align: center; }
.abk-card { width: calc(var(--u) * 600); background: rgba(16,16,18,.78); border: 1px solid rgba(255,255,255,.22); border-radius: calc(var(--u) * 22); padding: calc(var(--u) * 34) calc(var(--u) * 30); }
.abk-card h2 { font-size: max(14px, calc(var(--u) * 24)); font-weight: 700; margin: 0 0 calc(var(--u) * 12); }
.abk-card p { font-size: max(13px, calc(var(--u) * 22)); line-height: 1.45; margin: 0; color: rgba(255,255,255,.86); }
.abk-ans { display: grid; gap: calc(var(--u) * 10); margin: calc(var(--u) * 30) auto 0; width: calc(var(--u) * 430); }
.abk-ans button { height: max(30px, calc(var(--u) * 54)); border-radius: 999px; border: 1px solid rgba(255,255,255,.35); background: transparent; font-size: max(13px, calc(var(--u) * 22)); }
.abk-ans button:hover { background: rgba(255,255,255,.08); }
.abk-ans button.is-no { border-color: #ff8f7a; color: #ffb9ab !important; animation: abk-shake .3s; }
.abk-dots { display: flex; gap: calc(var(--u) * 14); justify-content: center; margin-top: calc(var(--u) * 26); }
.abk-dots i { width: calc(var(--u) * 13); height: calc(var(--u) * 13); border-radius: 50%; background: rgba(255,255,255,.3); }
.abk-dots i.on { background: #fff; }
.abk-orb { width: calc(var(--u) * 240); height: calc(var(--u) * 240); border-radius: 50%; display: grid; place-items: center; text-align: center; font-size: max(11px, calc(var(--u) * 21)); letter-spacing: .06em;
  background: radial-gradient(circle at 30% 30%, rgba(255,140,120,.85), transparent 55%), radial-gradient(circle at 70% 70%, rgba(90,200,190,.85), transparent 55%), rgba(160,160,190,.55);
  box-shadow: 0 0 0 calc(var(--u) * 12) rgba(255,255,255,.08); backdrop-filter: blur(8px); }
.abk-pulse { display: flex; gap: calc(var(--u) * 10); justify-content: center; margin-top: calc(var(--u) * 12); }
.abk-pulse i { width: calc(var(--u) * 12); height: calc(var(--u) * 12); border-radius: 50%; background: #fff; animation: abk-dot 1s infinite ease-in-out; }
.abk-pulse i:nth-child(2) { animation-delay: .15s; background: #8d6bff; } .abk-pulse i:nth-child(3) { animation-delay: .3s; }
.abk-pix { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; z-index: -1; filter: brightness(.8); }
.abk-pop { position: absolute; inset: 0; display: grid; place-items: center; background: rgba(0,0,0,.45); z-index: 5; }
.abk-pop .abk-card { width: calc(var(--u) * 594); }
.abk-pop .abk-pills { margin-top: calc(var(--u) * 34); justify-content: flex-end; }
.abk-ring { width: calc(var(--u) * 150); height: calc(var(--u) * 150); border-radius: 50%; margin: calc(var(--u) * 40) auto 0; border: calc(var(--u) * 14) solid rgba(255,255,255,.15); border-top-color: #4b8fd6; animation: abk-spin 1.2s linear infinite; }
.abk-start { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; padding: calc(var(--u) * 70) calc(var(--u) * 48); background: linear-gradient(transparent 45%, rgba(0,0,0,.85)); }
.abk-start h2 { font-size: calc(var(--u) * 44); font-weight: 800; line-height: 1.12; text-transform: uppercase; margin: 0; max-width: calc(var(--u) * 460); }
.abk-begin { position: absolute; left: 50%; top: 66%; transform: translate(-50%, -50%); }
.abk-wall { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1; }
.abk-pick { position: absolute; left: 34%; top: 41.5%; width: 55%; height: 41%; border: 2px solid transparent; border-radius: calc(var(--u) * 6); background: transparent; padding: 0; }
.abk-pick:hover, .abk-pick:focus-visible { border-color: #fff; }
.abk-pick span { position: absolute; left: 0; right: 0; bottom: calc(var(--u) * -54); font-size: max(12px, calc(var(--u) * 20)); font-weight: 600; text-align: center; }
.abk-hint { position: absolute; right: calc(var(--u) * 40); bottom: calc(var(--u) * 40); font-size: max(12px, calc(var(--u) * 21)); font-weight: 600; background: rgba(0,0,0,.55); padding: calc(var(--u) * 10) calc(var(--u) * 18); border-radius: 999px; }
.abk-portrait { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 55%; object-fit: cover; object-position: center bottom; z-index: -1; }
.abk-fade { animation: abk-in .28s ease-out; }
.abk-tap { padding: 0; border: 0; background: none; display: block; }
.abk-cap { font-style: italic; font-size: max(12px, calc(var(--u) * 19)); margin-top: calc(var(--u) * 14); color: rgba(255,255,255,.85); }
.abk-side { display: grid; gap: 14px; align-content: start; }
.rf .abk-side p { font-size: 17px; line-height: 1.5; color: #1d1d1f; margin: 0; }
.rf .abk-side ol { margin: 0; padding-left: 20px; display: grid; gap: 8px; font-size: 16px; line-height: 1.45; color: #3a3a3c; }
.rf .abk-side small { font-size: 14px; line-height: 1.5; color: #6b6a6a; }
@keyframes abk-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
@keyframes abk-dot { 0%, 100% { transform: scale(.6); opacity: .5; } 50% { transform: scale(1); opacity: 1; } }
@keyframes abk-spin { to { transform: rotate(360deg); } }
@keyframes abk-shake { 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
@media (prefers-reduced-motion: reduce) { .abk-fade, .abk-pulse i, .abk-ring, .abk-ans button.is-no { animation: none; } }
`;

const Back = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
const Home = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20H4z" /><path d="M10 20v-5h4v5" /></svg>;
const Mic = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>;

// The "Transforming" screen shows the painting broken into large squares, as in the Figma file.
function Pixelated({ src }: { src: string }) {
  const c = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => { const el = c.current; if (!el) return; el.width = 26; el.height = 35; const x = el.getContext('2d')!; x.drawImage(img, 0, 0, img.width, img.width * 35 / 26 > img.height ? img.height : img.width * 35 / 26, 0, 0, 26, 35); };
    img.src = src;
  }, [src]);
  return <canvas ref={c} className="abk-pix" aria-hidden="true" />;
}

export function AbdKiosk({ src, initial = 'start' }: { src: (name: string) => string; initial?: Screen }) {
  const [screen, setScreen] = useState<Screen>(initial);
  const [pick, setPick] = useState<{ label: string; img: string } | null>(null);
  const [original, setOriginal] = useState(false);
  const [q, setQ] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const timer = useRef<number>();
  const painting = src('elasticita.jpg');

  const go = (s: Screen) => { window.clearTimeout(timer.current); setOriginal(false); setWrong(null); setScreen(s); };
  const later = (s: Screen, ms: number) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setScreen(s), ms); };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const transform = (o: { label: string; img: string }) => { setPick(o); go('making'); later('result', 2200); };
  const stopListening = () => { if (!listening) return; setListening(false); transform({ label: 'Your own idea', img: 'bw.jpg' }); };
  const answer = (i: number) => {
    if (i !== QUIZ[q].right) { setWrong(i); return; }
    setWrong(null);
    if (q < QUIZ.length - 1) setQ(q + 1); else { go('printing'); }
  };

  const title = TITLES[screen];
  const back = BACK[screen];
  const bar = screen !== 'start' && screen !== 'choose' && screen !== 'making' && (
    <div className="abk-bar">
      <button className="abk-ic" aria-label="Back" hidden={!back || screen === 'quiz' || screen === 'printing'} onClick={() => back && go(back)}><Back /></button>
      <h2 className={`abk-title${screen === 'home' ? ' abk-title--b' : ''}`}>{title}</h2>
      <button className="abk-ic" aria-label="Home: back to the painting" onClick={() => go('home')}><Home /></button>
    </div>
  );

  let body: JSX.Element;
  switch (screen) {
    case 'start':
      body = <>
        <img className="abk-wall" src={src('wall.jpg')} alt="" />
        <div className="abk-start"><h2>Explore your favorite paintings, transform and print them!</h2></div>
        <button className="abk-orb abk-begin" onClick={() => go('choose')}>BEGIN<br />EXPERIENCE</button>
      </>;
      break;
    case 'choose':
      body = <>
        <img className="abk-wall" src={src('wall.jpg')} alt="A wall of six paintings: The Bass Bottle by Picasso, Portrait of Paul Guillaume by Modigliani, Elasticità by Boccioni and others" />
        <button className="abk-pick" onClick={() => go('home')}><span>Choose Elasticità</span></button>
        <p className="abk-hint">Scroll and select</p>
      </>;
      break;
    case 'home':
      body = <>
        <div className="abk-bg" style={{ backgroundImage: `url(${painting})` }} />
        <div className="abk-body" style={{ justifyContent: 'center' }}>
          <img className="abk-art" src={painting} alt="Elasticità by Umberto Boccioni, 1912" style={{ marginTop: 'calc(var(--u) * 60)' }} />
          <div className="abk-pills">
            <button className="abk-pill" onClick={() => go('ask')}>Ask questions</button>
            <button className="abk-pill" onClick={() => go('transform')}>Transform artwork</button>
          </div>
        </div>
      </>;
      break;
    case 'ask':
      body = <>
        <div className="abk-bg abk-bg--soft" style={{ backgroundImage: `url(${painting})` }} />
        <div className="abk-body" style={{ gap: 'calc(var(--u) * 12)', paddingTop: 'calc(var(--u) * 130)' }}>
          <button className="abk-q" onClick={() => go('artist')}>I want to know more about the artist.</button>
          <button className="abk-q" onClick={() => go('futurism')}>What is Futurism?</button>
          <p className="abk-note" style={{ marginTop: 'auto' }}>Need more options? Use the microphone</p>
        </div>
      </>;
      break;
    case 'artist':
      body = <>
        <img className="abk-portrait" src={src('boccioni.jpg')} alt="Umberto Boccioni, drawn as an outlined photo in front of a city" />
        <div className="abk-body"><div className="abk-card abk-fade">
          <h2>Umberto Boccioni, 1882–1916</h2>
          <p>An Italian painter and sculptor, and one of the leading figures of Futurism. He wanted a painting to show movement and energy, not still objects.</p>
        </div></div>
      </>;
      break;
    case 'futurism':
      body = <>
        <div className="abk-bg" style={{ backgroundImage: `url(${painting})` }} />
        <div className="abk-body"><div className="abk-card abk-fade">
          <h2>Futurism</h2>
          <p>An Italian art movement launched in 1909 by the poet Filippo Tommaso Marinetti. Its artists celebrated speed, machines and the modern city, and broke forms apart to show motion.</p>
        </div></div>
      </>;
      break;
    case 'transform':
    case 'listen':
      body = <>
        <div className="abk-bg" style={{ backgroundImage: `url(${painting})` }} />
        <div className="abk-body">
          <img className="abk-art" src={painting} alt="Elasticità by Umberto Boccioni" style={{ width: 'calc(var(--u) * 300)' }} />
          {listening
            ? <p className="abk-lead" aria-live="polite">Listening… let go when you have said your idea</p>
            : <p className="abk-lead">Select between available options</p>}
          <div className="abk-opts" style={{ visibility: listening ? 'hidden' : undefined }}>
            {['Style', 'Theme'].map((g) => (
              <div key={g} className="abk-col">
                <h3>{g} options</h3>
                {OPTIONS.filter((o) => o.group === g).map((o) => <button key={o.label} className="abk-chip" onClick={() => transform(o)}>{o.label}</button>)}
              </div>
            ))}
          </div>
          <p className="abk-lead" style={{ marginTop: 'auto' }}>Or hold the button to add your own idea</p>
          <button className="abk-mic" aria-label="Hold to say your own idea" aria-pressed={listening}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setListening(true); }} onPointerUp={stopListening} onPointerCancel={() => setListening(false)}
            onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); setListening(true); } }}
            onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') stopListening(); }}><Mic /></button>
        </div>
      </>;
      break;
    case 'making':
      body = <>
        <Pixelated src={painting} />
        <div className="abk-body" style={{ justifyContent: 'center', inset: 0 }} role="status">
          <div className="abk-orb" style={{ marginTop: 'calc(var(--u) * 260)' }}><span>TRANSFORMING<span className="abk-pulse"><i /><i /><i /></span></span></div>
        </div>
      </>;
      break;
    case 'result':
      body = <>
        <div className="abk-bg" style={{ backgroundImage: `url(${painting})` }} />
        <div className="abk-body">
          <button className="abk-tap abk-fade" onClick={() => setOriginal(!original)} aria-label={original ? 'Show the new artwork' : 'Show the original painting'}>
            <img className="abk-art abk-art--big" src={original ? painting : src(pick!.img)} alt={original ? 'The original Elasticità' : `Elasticità transformed: ${pick!.label}`} />
          </button>
          <p className="abk-cap">{original ? 'This is the original. Press it again to see yours.' : `${pick!.label}. Press the picture to view the original artwork.`}</p>
          <div className="abk-pills">
            <button className="abk-pill abk-pill--dark" onClick={() => go('transform')}>Try again ↻</button>
            <button className="abk-pill" onClick={() => go('ready')}>Love it</button>
          </div>
        </div>
      </>;
      break;
    case 'ready':
    case 'wall':
    case 'added':
      body = <>
        <div className="abk-bg" style={{ backgroundImage: `url(${painting})` }} />
        <div className="abk-body">
          <img className="abk-art abk-art--big" src={src(pick!.img)} alt={`Your artwork: ${pick!.label}`} />
          <p className="abk-lead" style={{ alignSelf: 'flex-start', marginLeft: 'calc(var(--u) * 0)' }}>Your artwork is ready!</p>
          <div className="abk-pills">
            <button className="abk-pill" onClick={() => go('wall')}>Project on wall</button>
            <button className="abk-pill" onClick={() => { setQ(0); go('quiz'); }}>Print</button>
          </div>
        </div>
        {screen === 'wall' && (
          <div className="abk-pop" role="dialog" aria-label="Project on wall?">
            <div className="abk-card abk-fade">
              <h2>Project on wall?</h2>
              <p>Your artwork joins the wall of the room, next to the works other visitors made today.</p>
              <div className="abk-pills">
                <button className="abk-pill abk-pill--dark" onClick={() => go('ready')}>Cancel</button>
                <button className="abk-pill" onClick={() => go('added')}>Project</button>
              </div>
            </div>
          </div>
        )}
        {screen === 'added' && (
          <div className="abk-pop" role="status">
            <div className="abk-card abk-fade" style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: 'calc(var(--u) * 34)' }}>Your artwork is added</h2>
              <div className="abk-pills"><button className="abk-pill" onClick={() => go('ready')} style={{ margin: '0 auto' }}>Done</button></div>
            </div>
          </div>
        )}
      </>;
      break;
    case 'quiz':
      body = <>
        <div className="abk-bg" style={{ backgroundImage: `url(${src('wall.jpg')})` }} />
        <div className="abk-body">
          <img className="abk-art" src={painting} alt="Elasticità" style={{ width: 'calc(var(--u) * 300)' }} />
          <div className="abk-card" style={{ marginTop: 'calc(var(--u) * 60)' }} key={q}>
            <h2>{QUIZ[q].q}</h2>
            <p style={{ fontSize: 'calc(var(--u) * 19)' }}>Answer three questions to print your postcard.</p>
            <div className="abk-ans">
              {QUIZ[q].a.map((a, i) => <button key={a} className={wrong === i ? 'is-no' : ''} onClick={() => answer(i)}>{a}</button>)}
            </div>
            <p aria-live="polite" style={{ textAlign: 'center', marginTop: 'calc(var(--u) * 14)', minHeight: '1.4em' }}>{wrong !== null ? 'Not quite. Try another answer.' : ''}</p>
            <div className="abk-dots" aria-label={`Question ${q + 1} of 3`}>{QUIZ.map((_, i) => <i key={i} className={i === q ? 'on' : ''} />)}</div>
          </div>
        </div>
      </>;
      break;
    case 'printing':
      body = <>
        <div className="abk-bg" style={{ backgroundImage: `url(${src('wall.jpg')})` }} />
        <div className="abk-body">
          <img className="abk-art" src={src(pick!.img)} alt="Your artwork" style={{ width: 'calc(var(--u) * 300)' }} />
          <div className="abk-card abk-fade" style={{ marginTop: 'calc(var(--u) * 60)' }} role="status">
            <h2>Great job!</h2>
            <p>Your postcard is being printed…</p>
            <div className="abk-ring" />
          </div>
          <div className="abk-pills"><button className="abk-pill" onClick={() => { setPick(null); go('start'); }}>Start again</button></div>
        </div>
      </>;
      break;
  }

  return (
    <div className="abk">
      <style>{css}</style>
      <div className="abk-dev">
        <div className="abk-scr" aria-label="Art Beyond Dimension touch screen" role="region">
          {bar}
          <div key={screen} className="abk-fade" style={{ position: 'absolute', inset: 0, zIndex: screen === 'start' || screen === 'choose' ? 1 : 0 }}>{body}</div>
        </div>
      </div>
      <div className="abk-side">
        <p>The totem in the museum room, rebuilt from the Figma screens for Boccioni's Elasticità. Everything on the screen works.</p>
        <ol>
          <li>Begin, and choose Elasticità on the wall.</li>
          <li>Ask about the artist or about Futurism.</li>
          <li>Transform the painting with a style or a theme, or hold the microphone to say your own idea.</li>
          <li>Project it on the wall, or answer three questions to print it as a postcard.</li>
        </ol>
        <small>The new artworks are the ones we generated for the prototype. The voice step is simulated.</small>
      </div>
    </div>
  );
}
