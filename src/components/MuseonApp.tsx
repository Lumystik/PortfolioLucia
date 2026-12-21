import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Button } from '@/src/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/src/components/ui/toggle-group';
import phoneLoop from '../../images/museon/demo-phone.mp4';
import phonePoster from '../../images/museon/demo-phone-poster.jpg';

// [AGENT NOTE] The working Museon app inside the case study. The app itself is a static page in public/museon-app;
// this component frames it, scales it to the column like a picture of the screen, and opens a screen of it when the
// reader picks a step. Wide columns show the desktop layout at 1200 px; phones get the app's own phone layout.
// Under 768 px the live app is swapped for a muted looping recording of it, so phones never get a cramped frame.
// Usage: <MuseonApp />

const APP = `${((import.meta as any).env?.BASE_URL ?? '/').replace(/\/$/, '')}/museon-app/index.html`;
const W = 1200, H = 900, PHONE = 620;

const STEPS = [
  { go: 'dashboard', title: 'Plan the day', hint: 'Change the status of a task and watch the ring and its numbers follow.' },
  { go: 'calendar', title: 'Share a calendar', hint: 'Drag an activity to another day, or hide a calendar on the left.' },
  { go: 'project-tessile', title: 'Prepare an exhibition', hint: 'Press “+ add heritage” and choose the objects to put on display.' },
  { go: 'collection', title: 'Find an object', hint: 'Pick a room, then open an object to read its record.' },
  { go: 'dashboard+talk', title: 'Turn talk into tasks', hint: 'A sample meeting is written down live. Press the underlined words to make a task.' },
];

const css = `
.mus { display: grid; gap: 18px; min-width: 0; }
.mus button:focus-visible, .mus a:focus-visible { outline: 2px solid #1600ff; outline-offset: 3px; }
.mus-screen { position: relative; width: 100%; overflow: hidden; border-radius: 2px; background: #dcdcdc; border: 1px solid rgba(10, 10, 10, .12); }
.mus-screen iframe { display: block; border: 0; transform-origin: 0 0; background: #dcdcdc; }
.mus-screen:fullscreen { border-radius: 0; }
.mus-wait { position: absolute; inset: 0; display: grid; place-items: center; color: #555; font-size: 15px; pointer-events: none; }
.mus-foot { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px 32px; }
.rf .mus-hint { flex: 1 1 320px; font-size: 17px; font-weight: 400; line-height: 1.45; color: #1d1d1f; }
.mus-loop { position: relative; width: min(100%, 360px); margin-inline: auto; border: 1px solid rgba(10, 10, 10, .12); border-radius: 0; overflow: hidden; background: #dcdcdc; aspect-ratio: 600 / 1192; }
.mus-loop video { display: block; width: 100%; height: 100%; object-fit: cover; cursor: pointer; }
.mus-badge { position: absolute; top: 10px; left: 10px; padding: 3px 6px; border-radius: 2px; background: #0a0a0a; color: #fff; font: 500 11px/1.2 'Geist Mono', ui-monospace, monospace; letter-spacing: .04em; pointer-events: none; }
.rf .mus-loop-cap { font-size: 14px; line-height: 1.5; color: #525252; text-align: left; }
.rf .mus-note { font-size: 14px; line-height: 1.5; color: #6b6a6a; }
`;

function useSmall() {
  const q = '(max-width: 767px)';
  const [small, setSmall] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setSmall(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return small;
}

// Phones: the recording plays on its own, muted and looping; a tap pauses or plays it. Reduced motion starts it paused.
function PhoneLoop() {
  const video = useRef<HTMLVideoElement>(null);
  const [still] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const toggle = () => { const v = video.current; if (v) v.paused ? v.play().catch(() => {}) : v.pause(); };
  return (
    <figure className="mus">
      <style>{css}</style>
      <div className="mus-loop">
        <video ref={video} src={phoneLoop} poster={phonePoster} autoPlay={!still} muted loop playsInline preload="metadata" onClick={toggle} aria-label="Recording of the working Museon app on a phone: the dashboard, the shared calendar, an exhibition project, the collection and live meeting notes. Tap to pause or play." />
        <span className="mus-badge" aria-hidden="true">[DESKTOP INTERACTIVE]</span>
      </div>
      <figcaption className="mus-loop-cap">A recording of the working app. Open this page on a computer to click through it yourself, or <a href={`${APP}?embed`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">open the app in a new tab</a>.</figcaption>
    </figure>
  );
}

// preset opens one of the steps on load; framed hides the step buttons when the page's demo toolbar drives them.
export function MuseonApp({ preset = 0, framed = false }: { preset?: number; framed?: boolean }) {
  return useSmall() ? <PhoneLoop /> : <MuseonLive preset={preset} framed={framed} />;
}

function MuseonLive({ preset, framed }: { preset: number; framed: boolean }) {
  const screen = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [width, setWidth] = useState(0);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [full, setFull] = useState(false);
  const [step, setStep] = useState(preset);

  useLayoutEffect(() => {
    const el = screen.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The app loads when the reader gets close to it, so it costs nothing on the way in.
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(el);
    const onFull = () => setFull(document.fullscreenElement === el);
    document.addEventListener('fullscreenchange', onFull);
    return () => { io.disconnect(); document.removeEventListener('fullscreenchange', onFull); };
  }, []);

  const open = (i: number) => {
    setStep(i);
    setNear(true);
    if (ready) frame.current?.contentWindow?.postMessage({ museon: STEPS[i].go }, window.location.origin);
  };
  // A step picked while the app is still loading opens as soon as it is ready.
  const onLoad = () => {
    setReady(true);
    if (step) frame.current?.contentWindow?.postMessage({ museon: STEPS[step].go }, window.location.origin);
  };

  const phone = width > 0 && width < PHONE;
  const scale = full || phone || !width ? 1 : width / W;
  const size = full ? { width: '100%', height: '100%' } : phone ? { width: '100%', height: 680 } : { width: W, height: H, transform: `scale(${scale})` };
  const canFull = typeof document !== 'undefined' && document.fullscreenEnabled;

  return (
    <div className="mus">
      <style>{css}</style>
      {!framed && <ToggleGroup type="single" variant="outline" value={String(step)} onValueChange={(v) => open(v ? Number(v) : step)} aria-label="Things to try in the app" className="flex-wrap">
        {STEPS.map((s, i) => <ToggleGroupItem key={s.title} value={String(i)}>{s.title}</ToggleGroupItem>)}
      </ToggleGroup>}
      <div ref={screen} className="mus-screen" style={{ height: full ? undefined : phone ? 680 : H * scale }}>
        {!ready && <span className="mus-wait">Loading the app</span>}
        {near && <iframe ref={frame} src={`${APP}?embed`} title="Museon, the working app" onLoad={onLoad} style={size} />}
      </div>
      <div className="mus-foot">
        <p className="mus-hint" aria-live="polite">{STEPS[step].hint}</p>
        <div className="flex gap-5">
          {canFull && !phone && <Button variant="link" className="px-0" onClick={() => { setNear(true); screen.current?.requestFullscreen().catch(() => {}); }}>Full screen</Button>}
          <Button asChild variant="link" className="px-0"><a href={`${APP}?embed`} target="_blank" rel="noopener noreferrer">Open in a new tab</a></Button>
        </div>
      </div>
      <p className="mus-note">A working rebuild of the final design. Everything can be clicked and edited, and nothing is saved. People and contact details are placeholders, and chat replies are automatic.</p>
    </div>
  );
}
