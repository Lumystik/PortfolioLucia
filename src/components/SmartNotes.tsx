import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

// [AGENT NOTE] The Smart notes demo from the Museon interactive read, rebuilt for the case study.
// A sample conversation darkens word by word as it scrolls into view; five promises in it are underlined,
// and pressing one pulls it out as a task in the list beside it. Nothing is saved.
// Usage: <SmartNotes />

type Part = string | { say: string; task: string };

const TALK: Part[][] = [
  ["Good morning, Ester. What's on the agenda for today?"],
  ['Well, we have quite a few tasks to delegate, and we also need to decide what to assign to the interns.'],
  ["Right, let's divide and conquer. ", { say: "I'll take a look at the upcoming exhibit layout and make sure everything is on track.", task: 'Review the exhibit layout' }, ' That way, I can ensure the installations are proceeding smoothly.'],
  ['Great, ', { say: "I'll handle the marketing materials for the next event.", task: 'Prepare marketing for the next event' }, ' We need to get the word out and attract as many visitors as possible.'],
  ['Agreed. And perhaps we can have another ', { say: 'intern work with me on drafting social media posts and updating our website with the latest event information.', task: 'Draft social posts and update the website' }],
  ['Perfect. ', { say: "I'll talk to them and provide clear instructions", task: 'Brief the interns' }, " on what we need from each of them. It's essential to make sure they're involved in meaningful tasks and learning opportunities."],
  ["Absolutely. Let's set them up for success. Oh, and don't forget to ", { say: 'remind them about the importance of attention to detail and professionalism in everything they do.', task: 'Remind interns about detail and professionalism' }],
  ["Will do. I'll catch up with you later to see how everything's going."],
];

const TASKS = TALK.flat().filter((p): p is { say: string; task: string } => typeof p !== 'string').map((p) => p.task);
const TOTAL = TALK.flat().reduce((n, p) => n + (typeof p === 'string' ? p : p.say).split(/\s+/).filter(Boolean).length, 0);

const css = `
.sn { display: grid; grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 72px); }
.sn-talk { font-size: clamp(20px, 2.1vw, 28px); line-height: 1.4; letter-spacing: -.015em; font-weight: 400; }
.sn-talk p { margin: 0 0 .75em; color: #8a8a8e; }
.sn-talk p:nth-child(even) { padding-left: clamp(0px, 4vw, 56px); }
.sn-w { transition: color .25s; }
.sn-w.on { color: #000; }
.sn-pr { cursor: pointer; text-decoration: underline; text-decoration-color: #ee4a03; text-decoration-thickness: 3px; text-underline-offset: .16em; border-radius: 3px; transition: background .2s; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.sn-pr:hover { background: #fecdb8; }
.sn-pr[aria-pressed=true] { background: #ee4a03; text-decoration: none; box-shadow: 0 0 0 .1em #ee4a03; }
.sn-pr[aria-pressed=true] .sn-w { color: #fff; }
.sn-pr:focus-visible { outline: 2px solid #1600ff; outline-offset: 3px; }
.sn-side { position: sticky; top: 110px; align-self: start; }
.sn-blob { height: 170px; display: grid; place-items: center; }
.sn-blob i { width: 130px; height: 148px; background: #c4c4c4; border-radius: 58% 42% 38% 62% / 52% 46% 54% 48%; filter: blur(9px); animation: sn-spin 14s linear infinite; transition: scale .5s cubic-bezier(.2,1.8,.4,1), background .4s; }
@keyframes sn-spin { to { rotate: 1turn; } }
.rf .sn-side h4 { margin: 0; font-size: 22px; font-weight: 500; letter-spacing: -.02em; }
.sn-list { margin: 12px 0 0; padding: 0; list-style: none; }
.sn-list li { padding: 11px 0; border-top: 1px solid #d9d9dc; font-size: 17px; line-height: 1.35; animation: sn-in .4s cubic-bezier(.2,.8,.2,1); }
.sn-list li::before { content: ""; display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #ee4a03; margin-right: 10px; }
.sn-list .none { color: #6b6a6a; }
.sn-list .none::before { display: none; }
@keyframes sn-in { from { opacity: 0; translate: -24px 0; } }
@media (max-width: 860px) { .sn { grid-template-columns: minmax(0, 1fr); } .sn-side { position: sticky; top: auto; bottom: 0; z-index: 2; margin: 0 -24px; padding: 14px 24px 12px; background: #fff; border-top: 2px solid #ee4a03; box-shadow: 0 -10px 24px -16px rgba(0,0,0,.3); } .sn-blob { display: none; } .rf .sn-side h4 { font-size: 18px; } .sn-list { max-height: 26vh; overflow-y: auto; margin-top: 6px; } .sn-list li { padding: 8px 0; font-size: 16px; } }
@media (prefers-reduced-motion: reduce) { .sn * { animation: none !important; transition: none !important; } }
`;

export function SmartNotes() {
  const [got, setGot] = useState<number[]>([]);
  const [read, setRead] = useState(TOTAL);
  const talk = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const b = talk.current?.getBoundingClientRect();
      if (b) setRead(Math.max(0, Math.min(TOTAL, Math.round(((innerHeight * 0.72 - b.top) / b.height) * TOTAL))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  const toggle = (i: number) => setGot((g) => (g.includes(i) ? g.filter((x) => x !== i) : [...g, i]));
  const key = (i: number) => (e: KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(i); } };

  let w = 0, k = -1;
  const words = (text: string) => text.split(/(\s+)/).map((x, j) => (x.trim() ? <span key={j} className={`sn-w${w++ < read ? ' on' : ''}`}>{x}</span> : x));
  const n = got.length;

  return (
    <div className="sn">
      <style>{css}</style>
      <div className="sn-talk" ref={talk}>
        {TALK.map((line, li) => (
          <p key={li}>
            {line.map((part, pi) => {
              if (typeof part === 'string') return <span key={pi}>{words(part)}</span>;
              const i = ++k;
              return (
                <span key={pi} className="sn-pr" role="button" tabIndex={0} aria-pressed={got.includes(i)} aria-label={`${part.say} Make it a task: ${part.task}`} onClick={() => toggle(i)} onKeyDown={key(i)}>
                  {words(part.say)}
                </span>
              );
            })}
          </p>
        ))}
      </div>
      <aside className="sn-side">
        <div className="sn-blob" aria-hidden="true"><i style={{ scale: String(1 + n * 0.07), background: n === TASKS.length ? '#ee4a03' : undefined }} /></div>
        <h4 aria-live="polite">{n ? (n === TASKS.length ? `All ${n} promises are tasks` : `${n} of ${TASKS.length} pulled out`) : 'No tasks yet'}</h4>
        <ul className="sn-list">
          {n ? got.map((i) => <li key={i}>{TASKS[i]}</li>) : <li className="none">Five are hidden in the conversation.</li>}
        </ul>
      </aside>
    </div>
  );
}
