import { useState } from 'react';
import { motion } from 'framer-motion';
import { scenes } from '../architecture';

export default function ArchitectureBoard({ quiet, initialScene = 'software' }) {
  const [selected, setSelected] = useState(0);
  const [separated, setSeparated] = useState(true);
  const data = scenes[initialScene];
  const transition = quiet ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24 };
  return <div className="architecture-board overflow-hidden border-y border-edge">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge px-4 py-4"><span className="font-mono text-xs text-accent">{data.project}</span><button type="button" className="subtle-button !px-3 !py-2 !text-xs" aria-pressed={separated} onClick={() => setSeparated(!separated)}>{separated ? 'Collapse layers' : 'Separate layers'}</button></div>
    <div className="architecture-stage relative h-[330px] overflow-hidden sm:h-[355px]" role="group" aria-label={`${data.project} architecture layers`}>
      {[2, 1, 0].map(index => {
        const layer = data.layers[index];
        const y = separated ? 22 + (2 - index) * 82 : 105 + (2 - index) * 19;
        const x = separated ? index * 17 : index * 3;
        const angle = separated ? (initialScene === 'ml' ? 7 : -7) : 0;
        return <motion.button type="button" key={index} data-layer={index} className="architecture-layer absolute left-4 right-10 top-0 flex h-[122px] flex-col items-start justify-center border px-4 text-left" style={{ zIndex: 3 - index, backgroundColor: ['var(--diagram-top)', 'var(--diagram-middle)', 'var(--diagram-back)'][index], borderColor: selected === index ? 'var(--accent)' : 'var(--diagram-border)' }} initial={{ x, y, rotate: angle }} animate={{ x, y, rotate: angle }} transition={transition} aria-pressed={selected === index} onClick={() => setSelected(index)}><span className="font-mono text-[10px] uppercase tracking-wider text-muted">{layer.type}</span><span className="mt-1.5 text-[25px] font-medium tracking-tight text-[#eff5e9]">{layer.name}</span><span className="mt-1 text-xs text-muted">{layer.caption}</span></motion.button>;
      })}
    </div>
    <div className="border-t border-edge px-4 py-5">
      <div className="architecture-flow" data-quiet={quiet} role="group" aria-label="Inspect the layers in flow order">
        {data.layers.map((layer, index) => <div className="flow-step" key={layer.name}>
          {index > 0 && <span className="flow-arrow" aria-hidden="true">→</span>}
          <button type="button" className="subtle-button !min-h-11 !px-3 !py-2 !text-xs"
            aria-pressed={selected === index} aria-label={`Inspect ${layer.name}`}
            onClick={() => setSelected(index)}>{layer.name}</button>
        </div>)}
      </div>
      <p className="font-mono text-xs uppercase text-accent">{data.layers[selected].type} / {data.layers[selected].name}</p>
      <p className="mt-3 text-sm leading-7 text-muted" aria-live="polite">{data.layers[selected].detail}</p>
      <p className="mt-4 text-xs text-muted">{data.note}</p>
    </div>
  </div>;
}
