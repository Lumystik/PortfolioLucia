import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// [AGENT NOTE] The working Museon app inside the case study. The app itself is a static page in public/museon-app;
// this component frames it, scales it to the column like a picture of the screen, and opens a screen of it when the
// reader picks a step. Wide columns show the desktop layout at 1200 px; phones get the app's own phone layout.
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
.rf .mus-steps { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
.mus-steps button { min-height: 44px; white-space: nowrap; padding: 0 18px; border: 1px solid #000; border-radius: 999px; background: #fff; color: #000; font: inherit; font-size: 15px; cursor: pointer; transition: background .2s, color .2s; }
.mus-steps button:hover, .mus-steps button[aria-pressed="true"] { background: #000; color: #fff; }
.mus button:focus-visible, .mus a:focus-visible { outline: 2px solid #1600ff; outline-offset: 3px; }
.mus-screen { position: relative; width: 100%; overflow: hidden; border-radius: 12px; background: #dcdcdc; box-shadow: 0 0 0 1px #d9d9dc; }
.mus-screen iframe { display: block; border: 0; transform-origin: 0 0; background: #dcdcdc; }
.mus-screen:fullscreen { border-radius: 0; }
.mus-wait { position: absolute; inset: 0; display: grid; place-items: center; color: #555; font-size: 15px; pointer-events: none; }
.mus-foot { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px 32px; }
.rf .mus-hint { flex: 1 1 320px; font-size: 17px; font-weight: 400; line-height: 1.45; color: #1d1d1f; }
.mus-foot button, .mus-foot a { padding: 10px 0; border: 0; background: none; color: #000; font: inherit; font-size: 15px; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; }
.mus-foot div { display: flex; gap: 22px; }
.rf .mus-note { font-size: 14px; line-height: 1.5; color: #6b6a6a; }
@media (max-width: 700px) { .rf .mus-steps { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; padding: 3px; } .mus-steps button { flex: none; } }
@media (prefers-reduced-motion: reduce) { .mus-steps button { transition: none; } }
`;

export function MuseonApp() {
  const screen = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [width, setWidth] = useState(0);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [full, setFull] = useState(false);
  const [step, setStep] = useState(0);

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
      <ul className="mus-steps" aria-label="Things to try in the app">
        {STEPS.map((s, i) => <li key={s.title}><button type="button" aria-pressed={step === i} onClick={() => open(i)}>{s.title}</button></li>)}
      </ul>
      <div ref={screen} className="mus-screen" style={{ height: full ? undefined : phone ? 680 : H * scale }}>
        {!ready && <span className="mus-wait">Loading the app</span>}
        {near && <iframe ref={frame} src={`${APP}?embed`} title="Museon, the working app" onLoad={onLoad} style={size} />}
      </div>
      <div className="mus-foot">
        <p className="mus-hint" aria-live="polite">{STEPS[step].hint}</p>
        <div>
          {canFull && !phone && <button type="button" onClick={() => { setNear(true); screen.current?.requestFullscreen().catch(() => {}); }}>Full screen</button>}
          <a href={`${APP}?embed`} target="_blank" rel="noopener noreferrer">Open in a new tab</a>
        </div>
      </div>
      <p className="mus-note">A working rebuild of the final design. Everything can be clicked and edited, and nothing is saved. People and contact details are placeholders, and chat replies are automatic.</p>
    </div>
  );
}
