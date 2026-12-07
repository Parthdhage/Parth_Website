// A static printed-ink treatment, independent of motion and body-copy legibility.
export default function TextWear() {
  return <svg className="type-filter-definitions" aria-hidden="true" width="0" height="0"><defs>
    <filter id="type-wear" x="-2%" y="-6%" width="104%" height="112%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7" result="edgeNoise" />
      <feDisplacementMap in="SourceGraphic" in2="edgeNoise" scale="1.35" xChannelSelector="R" yChannelSelector="G" result="roughText" />
      <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" seed="11" result="inkGrain" />
      <feColorMatrix in="inkGrain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  20 0 0 0 -6.8" result="inkMask" />
      <feComposite in="roughText" in2="inkMask" operator="in" />
    </filter>
    <filter id="type-edge" x="-2%" y="-6%" width="104%" height="112%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="7" result="edgeNoise" />
      <feDisplacementMap in="SourceGraphic" in2="edgeNoise" scale=".7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs></svg>;
}
