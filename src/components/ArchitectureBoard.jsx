import { useState } from 'react';
import { motion } from 'framer-motion';
import { scenes } from '../architecture';

export default function ArchitectureBoard({ quiet, expanded = false, onExplore }) {
  const [scene, setScene] = useState('software');
  const [selected, setSelected] = useState(0);
  const [separated, setSeparated] = useState(true);
  const data = scenes[scene];
  const transition = quiet ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24 };

  if (!expanded) return <div className="system-notes">
    <p className="eyebrow">01 / APPLICATION NOTES</p>
    <h2 className="font-display text-4xl sm:text-5xl">Anatomy of a project.</h2>
    <p className="mt-3 text-sm text-muted">Agri-Handshake / team prototype</p>
    <div className="mt-7" role="group" aria-label="Project architecture layers">{data.layers.map((layer, index) => <button type="button" key={layer.name} className="system-note" aria-pressed={selected === index} onClick={() => setSelected(index)}><span className="font-mono text-xs text-muted">0{index + 1}</span><span className="text-sm text-muted">{layer.type}</span><span className="text-xl tracking-tight">{layer.name}</span><span aria-hidden="true">{selected === index ? '−' : '+'}</span></button>)}</div>
    <div className="system-caption"><p key={selected} className={quiet ? '' : 'caption-reveal'} aria-live="polite">{data.layers[selected].detail}</p></div>
    <button type="button" className="text-link" onClick={onExplore}>Explore layers <span aria-hidden="true">↗</span></button>
  </div>;

  return <div className="architecture-board overflow-hidden border-y border-edge">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge px-5 py-4">
      <span className="font-mono text-xs tracking-wider text-accent">{expanded ? data.project : 'INSIDE THE SOFTWARE'}</span>
      <button type="button" className="subtle-button !px-2.5 !py-1.5 !text-xs" aria-pressed={separated} onClick={() => setSeparated(!separated)}>{separated ? 'Collapse layers' : 'Separate layers'}</button>
    </div>
    {expanded && <div className="flex flex-wrap gap-2 px-5 pt-4" role="group" aria-label="Architecture scenes">{Object.entries(scenes).map(([key, value]) => <button type="button" key={key} className={`tab-button ${scene === key ? 'is-active' : ''}`} aria-pressed={scene === key} onClick={() => { setScene(key); setSelected(0); }}>{value.label}</button>)}</div>}
    <div className="architecture-stage relative h-[330px] overflow-hidden sm:h-[355px]" role="group" aria-label="Interactive software architecture layers">
      {[2, 1, 0].map(index => {
        const layer = data.layers[index];
        const y = separated ? 22 + (2 - index) * 82 : 105 + (2 - index) * 19;
        const x = separated ? index * 17 : index * 3;
        const angle = separated ? (scene === 'ml' ? 7 : -7) : 0;
        return <motion.button type="button" key={index} data-layer={index} className={`architecture-layer absolute left-5 right-10 top-0 flex h-[122px] flex-col items-start justify-center border px-5 text-left sm:right-14 ${selected === index ? 'border-[#c1d9ff]' : 'border-[#607da5]'}`} style={{ zIndex: 3 - index, backgroundColor: ['#36577c', '#284461', '#1c314d'][index] }} initial={{ x, y, rotate: angle }} animate={{ x, y, rotate: angle }} transition={transition} aria-pressed={selected === index} onClick={() => setSelected(index)}>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#b7cfee]">{layer.type}</span><span className="mt-1.5 font-sans text-[26px] font-medium tracking-[-.04em] text-[#f0f6ff]">{layer.name}</span><span className="mt-1 text-xs text-[#c1d5ee]">{layer.caption}</span><span className="layer-marks" aria-hidden="true"><i /><i /><i /></span>
        </motion.button>;
      })}
    </div>
    {<div className="border-t border-edge px-5 py-5"><div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Inspect a layer">{data.layers.map((layer, index) => <button key={layer.name} type="button" className={`tab-button border !px-3 !py-2 ${selected === index ? 'is-active' : '!border-edge'}`} aria-pressed={selected === index} aria-label={`Inspect ${layer.name}`} onClick={() => setSelected(index)}>{layer.name}</button>)}</div><p className="font-mono text-xs uppercase tracking-wider text-accent">{data.layers[selected].type} / {data.layers[selected].name}</p><p className="mt-2 min-h-20 text-base leading-7 text-muted" aria-live="polite">{data.layers[selected].detail}</p><p className="mt-4 text-xs text-muted/80">{data.note}</p><p className="mt-2 font-mono text-[11px] uppercase tracking-wide text-muted/70">Illustrative project architecture</p></div>}
  </div>;
}

