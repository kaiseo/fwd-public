export function FoldWave() {
  return <svg className="fold-wave" aria-hidden="true" viewBox="0 0 640 240" preserveAspectRatio="none">
    <defs>
      <linearGradient id="wave-ink">
        <stop stopColor="#143bff" stopOpacity="0"/>
        <stop offset=".32" stopColor="#355eff"/>
        <stop offset=".55" stopColor="#98bbff"/>
        <stop offset=".73" stopColor="#1846ff"/>
        <stop offset="1" stopColor="#799bff"/>
      </linearGradient>
      <pattern id="wave-grid" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r=".8" fill="#7295ff" opacity=".4"/>
      </pattern>
    </defs>
    <rect width="640" height="240" fill="url(#wave-grid)"/>
    <g fill="none" stroke="url(#wave-ink)" strokeWidth="1.3">
      {Array.from({length:52},(_,i)=>{
        const t=i/51
        return <path key={i} d={`M0 ${212-t*148} C150 ${240-t*250} 220 ${-80+t*400} 336 ${115+t*30} S480 ${240-t*310} 670 ${5+t*200}`}/>
      })}
    </g>
  </svg>
}
