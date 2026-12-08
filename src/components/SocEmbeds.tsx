import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';

// Screens of the SOC workspace, shown as they really are. Each one is a snapshot of the app's own markup with the
// product CSS that styles it (socScreens.data.ts, generated from the running app and scoped under .socs-<screen>),
// so the case study shows the real interface rather than a redrawing of it. Demo data only.
// The snapshots load as their own chunk, only on the page that uses them.

type Screen = { html: string; css: string; w: number; h: number | null; scope: string };
type Screens = Record<'cases' | 'canvas' | 'report' | 'policies' | 'activity', Screen> & { plugin: { shadow: string; w: number; h: number; tokens: Record<string, string> } };

let cache: Screens | null = null;
function useScreens(): Screens | null {
  const [s, setS] = useState<Screens | null>(cache);
  useEffect(() => {
    if (cache) return;
    let on = true;
    import('./socScreens.data').then((m) => {
      cache = m.SCREENS as unknown as Screens;
      if (on) setS(cache);
    });
    return () => { on = false; };
  }, []);
  return s;
}

// The product's own typefaces: Archivo for titles, Geist for the interface, JetBrains Mono for labels and numbers.
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=Geist:wght@300..700&family=JetBrains+Mono:wght@400;500&display=swap');
.socx { position: relative; border-radius: 12px; overflow: hidden; background: #0c0c11; box-shadow: 0 0 0 1px #ececee, 0 18px 36px -28px rgba(0,0,0,.35); }
.socx-scroll { overflow-x: auto; overflow-y: hidden; }
.socx-stage { transform-origin: 0 0; }
.socx-stage a { pointer-events: none; }
.socx-loading { display: grid; place-items: center; color: #6c7389; font: 12px/1 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .06em; text-transform: uppercase; }
.socx-back { position: absolute; left: 16px; bottom: 16px; z-index: 5; height: 30px; padding: 0 14px; border: 0; border-radius: 12px; background: #13121a; color: #e9ebf3; font: 400 13px/1 "Geist", system-ui, sans-serif; box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); cursor: pointer; }
.socx-back:hover { background: #1b1a24; }
.socx-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 16px 24px 0; background: transparent; }
.socx-bar small { font: 400 10px/1.5 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .6px; text-transform: uppercase; color: #6c7389; }
.socx-hint { margin-top: 14px; font-size: 16px; font-weight: 300; color: #8a8a8e; }
`;

let fontsInjected = false;
function Fonts() {
  // One copy of the font import for every screen on the page.
  const first = useMemo(() => { const f = !fontsInjected; fontsInjected = true; return f; }, []);
  useEffect(() => () => { if (first) fontsInjected = false; }, [first]);
  return first ? <style>{FONTS}</style> : null;
}

// Shows a screen at its own design width, scaled down to fit narrower columns, like a picture of the screen.
// Below minScale it stops shrinking and scrolls sideways instead, so the text stays readable on phones.
function ScaleFrame({ w, h, minScale = 0.5, startAtEnd = false, label, children }: { w: number; h: number | null; minScale?: number; startAtEnd?: boolean; label: string; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [innerH, setInnerH] = useState(h ?? 600);
  useLayoutEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const ro = new ResizeObserver(() => {
      setScale(Math.min(1, Math.max(minScale, o.clientWidth / w)));
      if (h == null) setInnerH(i.scrollHeight);
    });
    ro.observe(o); ro.observe(i);
    return () => ro.disconnect();
  }, [w, h, minScale]);
  // When the screen is wider than its column, open it scrolled to where the content is.
  useLayoutEffect(() => { const o = outer.current; if (o && startAtEnd) o.scrollLeft = o.scrollWidth; }, [scale, startAtEnd]);
  return (
    <div className="socx" aria-label={label} role="group" style={{ maxWidth: w }}>
      <div ref={outer} className="socx-scroll">
        <div style={{ width: w * scale, height: innerH * scale }}>
          <div ref={inner} className="socx-stage" style={{ width: w, height: h ?? undefined, transform: `scale(${scale})` }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

function Snapshot({ name, screen, html }: { name: string; screen: Screen; html?: string }) {
  return (
    <div className={`socs-${name} ${screen.scope}`} style={{ position: 'relative', width: screen.w, height: screen.h ?? undefined }}>
      <style>{screen.css}</style>
      <div style={{ height: '100%' }} dangerouslySetInnerHTML={{ __html: html ?? screen.html }} />
    </div>
  );
}

function Loading({ w, h }: { w: number; h: number }) {
  return <div className="socx" style={{ aspectRatio: `${w} / ${h}` }}><div className="socx-loading" style={{ height: '100%' }}>Loading the screen</div></div>;
}

// ---------------------------------------------------------------- Cases, with the incident taxonomy switch

type Tax = 'mitre' | 'enisa' | 'acn' | 'nis';
const TAXES: [Tax, string][] = [['mitre', 'MITRE ATT&CK'], ['enisa', 'ENISA'], ['acn', 'ACN Perimeter'], ['nis', 'ACN NIS']];
const HEADER: Record<Tax, string> = { mitre: 'Tactic', enisa: 'ENISA class', acn: 'ACN type', nis: 'NIS code' };
// From the survey's lib/tassonomia.ts (ACN from the ATT&CK tactic, ENISA per case) and lib/nis2.ts (the agent's NIS suggestions).
const ACN: Record<string, string> = { 'Command and Control': 'Comando e Controllo', Execution: 'Esecuzione', 'Initial Access': 'Accesso iniziale', 'Credential Access': 'Raccolta di credenziali', Persistence: 'Persistenza', Impact: 'Disservizio intenzionale' };
const ROWS: Record<string, { tactic: string; technique?: string; enisa: string; nis?: string }> = {
  'CASE-2291': { tactic: 'Command and Control', technique: 'T1071.001', enisa: 'Malicious code · infected system' },
  'CASE-2294': { tactic: 'Execution', technique: 'T1059.001 PowerShell', enisa: 'Intrusions · system compromise' },
  'CASE-2295': { tactic: 'Initial Access', technique: 'T1078 Valid Accounts', enisa: 'Intrusions · unprivileged account compromise' },
  'CASE-2296': { tactic: 'Credential Access', technique: 'T1003.001 LSASS Memory', enisa: 'Malicious code · infected system', nis: 'IS-4' },
  'CASE-2288': { tactic: 'Initial Access', technique: 'T1566.002 Spearphishing Link', enisa: 'Fraud · phishing' },
  'CASE-2284': { tactic: 'Persistence', enisa: 'Intrusions · privileged account compromise' },
  'CASE-2279': { tactic: 'Impact', technique: 'T1486 Data Encrypted for Impact', enisa: 'Information content security · unauthorised modification', nis: 'IS-2, IS-3' },
  'CASE-2270': { tactic: 'Execution', enisa: 'Other · undetermined' },
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function tagHtml(id: string, t: Tax) {
  const r = ROWS[id];
  if (!r) return '—';
  if (t === 'mitre') return esc(r.technique ? `${r.tactic} · ${r.technique}` : r.tactic);
  if (t === 'enisa') return esc(r.enisa);
  if (t === 'acn') return esc(ACN[r.tactic] ?? '—');
  return r.nis ? `<span style="color:var(--attention,#f2b23f)">${esc(r.nis)} (suggested)</span>` : '<span style="color:var(--muted,#6c7389)">—</span>';
}

export function TaxonomyQueue() {
  const screens = useScreens();
  const [tax, setTax] = useState<Tax>('mitre');
  const html = useMemo(() => screens?.cases.html
    .replace('{{txh}}', HEADER[tax])
    .replace(/\{\{tx:(CASE-\d+)\}\}/g, (_, id: string) => tagHtml(id, tax)), [screens, tax]);
  if (!screens || !html) return <Loading w={1180} h={760} />;
  const s = screens.cases;
  return (
    <>
      <Fonts />
      <ScaleFrame w={s.w} h={s.h} label="The cases list of the SOC workspace">
        <div className={`socs-cases ${s.scope}`}>
          <div className="schermo pieno prodotto socx-bar">
            <small>Incident taxonomy</small>
            <div className="n-seg" role="radiogroup" aria-label="Incident taxonomy">
              {TAXES.map(([k, label]) => (
                <button key={k} type="button" role="radio" aria-checked={tax === k} onClick={() => setTax(k)} style={{ padding: '4px 12px' }}>{label}</button>
              ))}
            </div>
          </div>
        </div>
        <Snapshot name="cases" screen={s} html={html} />
      </ScaleFrame>
    </>
  );
}

// ---------------------------------------------------------------- CISO: the AI Canvas and the report it builds

export function CisoMini() {
  const screens = useScreens();
  const [view, setView] = useState<'canvas' | 'report'>('canvas');
  if (!screens) return <Loading w={1180} h={640} />;
  const s = screens[view];
  return (
    <div
      style={{ position: 'relative' }}
      onClick={(e) => {
        const b = (e.target as HTMLElement).closest('button');
        if (view === 'canvas' && b && b.closest('.socs-canvas') && (b.textContent ?? '').trim().length > 12) setView('report');
      }}
    >
      <Fonts />
      <ScaleFrame w={s.w} h={s.h} label={view === 'canvas' ? 'The CISO AI Canvas' : 'A report built on the AI Canvas'}>
        <Snapshot name={view} screen={s} />
      </ScaleFrame>
      {view === 'report' && <button type="button" className="socx-back" onClick={() => setView('canvas')}>← Back to the canvas</button>}
      {view === 'canvas' && <p className="socx-hint">Click a suggested question to open the report the agent builds.</p>}
    </div>
  );
}

// ---------------------------------------------------------------- Policies canvas

export function AutonomyControl() {
  const screens = useScreens();
  if (!screens) return <Loading w={1418} h={878} />;
  const s = screens.policies;
  return (
    <>
      <Fonts />
      <ScaleFrame w={s.w} h={s.h} minScale={0.6} label="The policies canvas: orchestrator, agents, policy gate and asset groups">
        <Snapshot name="policies" screen={s} />
      </ScaleFrame>
    </>
  );
}

// ---------------------------------------------------------------- A case's activity: every step, who did it, under which policy

export function AgentFlow() {
  const screens = useScreens();
  if (!screens) return <Loading w={520} h={786} />;
  const s = screens.activity;
  return (
    <>
      <Fonts />
      <ScaleFrame w={s.w} h={s.h} minScale={0.68} label="The activity of case CASE-2296">
        <Snapshot name="activity" screen={s} />
      </ScaleFrame>
    </>
  );
}

// ---------------------------------------------------------------- The CISO plugin: the same agent, from the browser toolbar

// The plugin renders inside a shadow root with its own stylesheets in the app, so it is re-created the same way here:
// its styles stay inside the shadow root and cannot touch the page.
function ShadowSnapshot({ html, w, h, tokens }: { html: string; w: number; h: number; tokens: Record<string, string> }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
    root.innerHTML = html;
  }, [html]);
  // The app's design tokens the plugin reads from its page, set on the host so they reach inside the shadow root.
  return <div ref={host} style={{ width: w, height: h, ['--font-geist' as any]: '"Geist"', ['--font-archivo' as any]: '"Archivo"', ['--font-jetbrains' as any]: '"JetBrains Mono"', ...(tokens as any) }} />;
}

export function CisoPlugin() {
  const screens = useScreens();
  if (!screens) return <Loading w={1246} h={876} />;
  const s = screens.plugin;
  return (
    <>
      <Fonts />
      <ScaleFrame w={s.w} h={s.h} startAtEnd label="The CISO plugin open in the browser">
        <div style={{ background: s.tokens['--canvas'] ?? '#e9e9ec' }}><ShadowSnapshot html={s.shadow} w={s.w} h={s.h} tokens={s.tokens} /></div>
      </ScaleFrame>
    </>
  );
}
