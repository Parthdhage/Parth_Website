const range=n=>Array.from({length:n},(_,i)=>i);
function Flow({d}) {
  return <><path className="wire" d={d}/><path className="signal" d={d}/></>;
}
function Bars({values,x,y,gap=16,width=9}) {
  return values.map((h,i)=><rect key={i} className="bar" style={{animationDelay:i*.085+'s'}} x={x+i*gap} y={y-h} width={width} height={h} fill={i%3===1?'currentColor':'url(#etch)'}/>);
}
function Emotion(){
  return <>
    <Flow d="M174 111H229M367 111H431"/>
    <g className="s0">
      <path fill="url(#etch)" d="M41 64H174V144H94L64 171V144H41Z"/>
      <path className="solid" d="M34 56H167V136H87L57 163V136H34Z"/>
      <text x="100" y="90">I feel</text><text x="100" y="117" className="bold">delighted</text>
      <path className="draw" d="M49 125L150 122"/>
    </g>
    <g className="s1">
      <Bars values={[31,80,50,91,19,64,42,29]} x={235} y={157}/>
      <path d="M226 162H368"/><text x="298" y="190">TF-IDF</text><text x="483" y="29">XGBoost</text>
    </g>
    <g className="s2">
      {range(6).map(i=><path key={i} d={`M430 ${55+i*21}h${[19,105,37,13,26,10][i]}`} strokeWidth="9" opacity={i===1?1:.32}/>)}
      <text x="483" y="190" className="bold">Joy</text>
    </g>
  </>;
}
function Analyst(){
  return <>
    <Flow d="M174 111H227M375 111H423"/>
    <g className="s0"><path className="solid" d="M57 29H138L169 60V184H57Z"/><path fill="url(#etch)" d="M138 29V60H169Z"/>
      <text x="106" y="90" className="bold">CSV</text><path d="M76 108H149M76 125H149M76 142H149M76 159H122"/></g>
    <g className="s1"><path d="M230 48H370V174H230ZM230 78H370M230 110H370M230 142H370M277 48V174M324 48V174"/>
      <path fill="url(#etch)" d="M230 48H370V78H230Z"/><path className="scan" d="M224 82H376" strokeWidth="4"/>
      <text x="300" y="134">?</text><text x="347" y="167">?</text></g>
    <g className="s2"><Bars values={[36,98,57,124,73]} x={429} y={172} gap={26} width={16}/><path d="M421 177H558"/></g>
  </>;
}
function Agri(){
  return <>
    <Flow d="M171 119H245M350 119H434"/>
    <g className="s0"><path d="M112 135V39M65 135H159L148 179H76Z" fill="url(#etch)"/>
      {range(4).map(i=><g key={i} transform={`translate(112 ${65+i*18})`}><path d="M0 0Q-36 2 -37 -25Q-7 -23 0 0M0 0Q36 2 37 -25Q7 -23 0 0" fill={i%2?'url(#dots)':'currentColor'}/></g>)}</g>
    <g className="s1">{range(3).map(i=><g key={i} transform={`translate(${237+i*12} ${45+i*25})`}><g className="bid" style={{animationDelay:i*.42+'s'}}><rect className="solid" width="104" height="69"/><text x="52" y="43">BID {i+1}</text></g></g>)}</g>
    <g className="s2"><path d="M457 100V72A36 36 0 0 1 529 72V100" strokeWidth="9"/><rect x="440" y="95" width="106" height="86" fill="url(#etch)"/><path d="M469 137L487 154L520 118" className="draw" strokeWidth="10"/></g>
  </>;
}
function GPA(){
  return <>
    <g className="s0">{range(8).map(i=><g key={i} transform={`translate(0 ${42+i*20})`}><path d="M39 0H151"/><rect x={57+(i*43)%82} y="-6" width="12" height="12" fill="currentColor"/></g>)}</g>
    <Flow d="M168 111H206M390 111H435"/>
    <g className="s1"><path d="M217 37V185H382"/>{range(34).map(i=><circle key={i} cx={227+i*4.4} cy={155-i*2.8+Math.sin(i*17)*22} r="3.4" fill="currentColor" stroke="none"/>)}
      <path className="draw" d="M224 162L256 151L278 124L308 116L340 84L381 57" strokeWidth="4"/></g>
    <g className="s2"><path d="M445 127A57 57 0 0 1 559 127" strokeWidth="13" strokeDasharray="2 5"/><path className="needle" d="M502 127L535 84" strokeWidth="5"/><circle cx="502" cy="127" r="6" fill="currentColor"/><text x="502" y="168" className="bold">GPA</text></g>
  </>;
}
function Gear({x,y,r}){
  return <g transform={`translate(${x} ${y})`}><g className="gear"><circle r={r} strokeWidth="17" strokeDasharray="10 8"/><circle r={r-8} fill="url(#etch)"/><circle r={r*.38} className="solid"/><path d={`M0 -${r*.38}V${r*.38}M-${r*.38} 0H${r*.38}`}/></g></g>;
}
function Axlemetry(){
  return <>
    <Flow d="M164 110H216M382 110H435"/>
    <g className="s0"><path d="M48 50H156V168H48ZM48 89H156M48 128H156" fill="url(#dots)" fillOpacity=".22"/><text x="102" y="78">mm</text><text x="102" y="117">kg</text><text x="102" y="155">rpm</text></g>
    <g className="s1"><Gear x={278} y={126} r={57}/><Gear x={353} y={67} r={32}/></g>
    <g className="s2"><path d="M437 48V148H557"/><path className="draw" d="M441 140Q470 138 483 98T553 56" strokeWidth="4"/><text x="498" y="181">JSON</text></g>
  </>;
}
function Varcas(){
  return <>
    <g className="s0"><rect x="46" y="34" width="276" height="147" className="solid"/><path d="M184 181V197M143 197H225M46 57H322"/><text x="125" y="114" className="bold">VARCAS</text><path d="M65 134H180M65 145H154"/></g>
    <g className="s1"><path fill="url(#etch)" d="M192 154L246 77H303L249 154ZM267 154L303 101V154Z"/><path d="M212 46H235M244 46H267M276 46H299" strokeWidth="4"/></g>
    <Flow d="M336 110H418"/>
    <g className="s2"><rect x="436" y="21" width="99" height="182" rx="12" className="solid"/><text x="485" y="63">VARCAS</text><path className="reflow" fill="url(#etch)" d="M450 135L491 79H521L481 135Z"/><path d="M451 151H520M451 162H501M477 190H494"/></g>
  </>;
}
function Baja(){
  return <>
    <g className="s0"><rect x="46" y="61" width="116" height="98" className="solid"/><path d="M63 110H75L89 78L108 141L122 96L135 110H147" className="draw"/><path d="M80 171H129"/></g>
    <Flow d="M162 110H219V159H272M315 140V79H398V140H474"/>
    <g className="s1"><path d="M239 147L274 54L322 29H393L448 110L514 134L491 163H275ZM274 54L342 145L393 29M342 145L448 110M322 29L302 111H267M393 29L399 122" strokeWidth="4"/><path fill="url(#etch)" d="M272 117L342 145L448 110L413 161H285Z"/></g>
    <g className="s2">{[268,485].map(x=><g key={x} transform={`translate(${x} 158)`}><g className="gear"><circle r="40" className="solid" strokeWidth="9" strokeDasharray="8 3"/><circle r="24" fill="url(#etch)"/><circle r="9" className="solid"/></g></g>)}</g>
  </>;
}
export const Illustrations={emotion:Emotion,analyst:Analyst,agri:Agri,gpa:GPA,axlemetry:Axlemetry,varcas:Varcas,ebaja:Baja};
