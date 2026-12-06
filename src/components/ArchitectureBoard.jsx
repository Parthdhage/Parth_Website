import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers3, Minus, Plus } from 'lucide-react';
import { scenes } from '../architecture';

export default function ArchitectureBoard({ quiet, expanded = false, onExplore }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: .1 });
  const [scene, setScene] = useState('software');
  const [selected, setSelected] = useState(0);
  const [separated, setSeparated] = useState(true);
  const [inspecting, setInspecting] = useState(false);
  const data = scenes[scene];
  const active = !quiet && inView && !inspecting;
  const transition = quiet ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24 };

  return <div ref={ref} className="architecture-board overflow-hidden rounded-xl border border-edge bg-[#142033]">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge px-5 py-4">
      <span className="font-mono text-xs tracking-wider text-accent">{expanded ? data.project : 'INSIDE THE SOFTWARE'}</span>
      {expanded ? <button type="button" className="subtle-button !px-2.5 !py-1.5 !text-xs" aria-pressed={separated} onClick={() => setSeparated(!separated)}>{separated ? <Minus size={13} /> : <Plus size={13} />}{separated ? 'Collapse layers' : 'Separate layers'}</button> : <Layers3 size={18} className="text-accent/70" aria-hidden="true" />}
    </div>
    {expanded && <div className="flex flex-wrap gap-2 px-5 pt-4" role="group" aria-label="Architecture scenes">{Object.entries(scenes).map(([key, value]) => <button type="button" key={key} className={`tab-button ${scene === key ? 'is-active' : ''}`} aria-pressed={scene === key} onClick={() => { setScene(key); setSelected(0); }}>{value.label}</button>)}</div>}
    <div className="architecture-stage relative h-[330px] overflow-hidden sm:h-[355px]" role="group" aria-label="Interactive software architecture layers" onPointerEnter={() => setInspecting(true)} onPointerLeave={() => setInspecting(false)} onFocusCapture={() => setInspecting(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInspecting(false); }}>
      <svg viewBox="0 0 500 355" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"><motion.path d="M315 40 L235 315" fill="none" stroke="#9ec2fa" strokeOpacity=".32" strokeWidth="1.5" strokeDasharray="4 14" animate={active ? { strokeDashoffset: [0, -108] } : { strokeDashoffset: 0 }} transition={active ? { duration: 7, repeat: Infinity, ease: 'linear' } : { duration: 0 }} /></svg>
      {[2, 1, 0].map(index => {
        const layer = data.layers[index];
        const y = separated ? 22 + (2 - index) * 82 : 105 + (2 - index) * 19;
        const x = separated ? index * 17 : index * 3;
        const angle = separated ? (scene === 'ml' ? 7 : -7) : 0;
        return <motion.button type="button" key={index} data-layer={index} className={`architecture-layer absolute left-5 right-10 top-0 flex h-[122px] flex-col items-start justify-center rounded-lg border px-5 text-left shadow-xl sm:right-14 ${selected === index ? 'border-[#c1d9ff]' : 'border-[#607da5]'}`} style={{ zIndex: 3 - index, backgroundColor: ['#36577c', '#284461', '#1c314d'][index] }} initial={{ x, y, rotate: angle }} animate={{ x, y: active && separated ? [y, y - 4, y] : y, rotate: angle }} transition={active && separated ? { x: transition, rotate: transition, y: { duration: 5 + index, repeat: Infinity, ease: 'easeInOut' } } : transition} whileHover={quiet ? undefined : { scale: 1.015 }} whileTap={quiet ? undefined : { scale: .985 }} aria-pressed={selected === index} onClick={() => setSelected(index)}>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#b7cfee]">{layer.type}</span><span className="mt-1.5 font-sans text-[26px] font-medium tracking-[-.04em] text-[#f0f6ff]">{layer.name}</span><span className="mt-1 text-xs text-[#c1d5ee]">{layer.caption}</span><span className="layer-marks" aria-hidden="true"><i /><i /><i /></span>
        </motion.button>;
      })}
    </div>
    {expanded ? <div className="border-t border-edge px-5 py-5"><div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Inspect a layer">{data.layers.map((layer, index) => <button key={layer.name} type="button" className={`tab-button border !px-3 !py-2 ${selected === index ? 'is-active' : '!border-edge'}`} aria-pressed={selected === index} aria-label={`Inspect ${layer.name}`} onClick={() => setSelected(index)}>{layer.name}</button>)}</div><p className="font-mono text-xs uppercase tracking-wider text-accent">{data.layers[selected].type} / {data.layers[selected].name}</p><p className="mt-2 min-h-20 text-base leading-7 text-muted" aria-live="polite">{data.layers[selected].detail}</p><p className="mt-4 text-xs text-muted/80">{data.note}</p><p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-muted/70">Illustrative project architecture</p></div> : <div className="flex items-center justify-between gap-4 border-t border-edge px-5 py-4"><span className="text-sm text-muted">{data.layers[selected].type} / {data.layers[selected].name}</span><button type="button" className="inline-flex items-center gap-2 text-sm font-medium text-accent" onClick={onExplore}>Explore layers <Plus size={15} aria-hidden="true" /></button></div>}
  </div>;
}

