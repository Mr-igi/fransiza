import { useId, useRef, useState } from 'react'

const mix = (a, b, t) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [x, y] = [p(a), p(b)]
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})`
}
const stop = (niz, s) => {
  for (let i = 1; i < niz.length; i++) if (s <= niz[i][0]) {
    const [a, b] = [niz[i - 1], niz[i]]
    return mix(a[1], b[1], (s - a[0]) / (b[0] - a[0]))
  }
  return niz.at(-1)[1]
}
const NEBO = [[8, '#f3c9a0'], [11, '#cfd9c4'], [16, '#d8dcc0'], [19, '#f08a4b'], [21, '#4c4a4c'], [24, '#1b241e']]
const ZID = [[8, '#8f6f57'], [13, '#a07c61'], [19, '#7c5f4a'], [22, '#4a3a2f'], [24, '#3a2e26']]
const LIST = [[8, '#56684f'], [13, '#64785a'], [19, '#48573f'], [22, '#27322a'], [24, '#1f2922']]
const POD = [[8, '#d9bf9e'], [13, '#eadac5'], [19, '#c49570'], [22, '#5b4a3d'], [24, '#463930']]

// Bašta kroz ceo dan: sat od 8 do 24 menja nebo, sunce, svetla i prozor.
export default function Basta({ sat, interaktivna = false }) {
  const id = useId()
  const ref = useRef(null)
  const [pas, setPas] = useState(false)
  const [pije, setPije] = useState(false)
  const t = (sat - 8) / 16
  const noc = Math.min(1, Math.max(0, (sat - 18) / 2.500))
  const sunce = Math.min(1, (sat - 8) / 12)
  const mis = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3))
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3))
  }
  const dugme = (f, label) => interaktivna ? {
    role: 'button', tabIndex: 0, 'aria-label': label, className: 'dodir', onClick: f,
    onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f() } },
  } : {}
  const stolica = (x, s = 1) => <g transform={`translate(${x} 0) scale(${s} 1)`} className="kontura">
    <path d="M0 760V575q0-45 40-45t40 45v75" fill="none" /><path d="M16 650v-62q0-34 24-34t24 34v62" fill="none" />
    <ellipse cx="52" cy="656" rx="58" ry="13" fill="#20261f" /><path d="M96 662l10 104M20 664l-6 100M78 666v90" fill="none" />
  </g>
  return (
    <svg ref={ref} className="basta" viewBox={interaktivna ? '0 0 720 860' : '0 290 720 520'} preserveAspectRatio="xMidYMax slice" onPointerMove={interaktivna ? mis : undefined}
      role={interaktivna ? 'group' : undefined} aria-label={interaktivna ? 'Crtež bašte kafića' : undefined} aria-hidden={interaktivna ? undefined : true}>
      <defs><radialGradient id={id}><stop offset="0" stopColor="#ffd38a" stopOpacity=".75" /><stop offset="1" stopColor="#ffd38a" stopOpacity="0" /></radialGradient></defs>
      <rect width="720" height="860" fill={stop(NEBO, sat)} />
      <g style={{ '--d': 8 }} className="dubina">
        {[[90, 90], [210, 50], [300, 130], [420, 70], [150, 200], [380, 190]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2 + i % 2} fill="#eadac5" opacity={noc} />)}
        <circle cx={352} cy={170 + (sunce - .4) ** 2 * 440} r="46" className="kontura" fill="#ff5414" opacity={1 - noc} />
        <g opacity={noc}><path className="kontura" d="M300 90a48 48 0 1 0 44 68 40 40 0 0 1-44-68z" fill="#eadac5" /></g>
        <path className="kontura" d="M-40 480V330h90v-60h80v90h70v-50h90v60h80v120z" fill={mix('#9aa78c', '#2a352c', noc)} />
      </g>
      <g style={{ '--d': 16 }} className="dubina">
        <path className="kontura" d="M400 -20H780V700H400Z" fill={stop(ZID, sat)} />
        <path className="kontura" d="M440 250H700V600H440Z" fill={mix('#2c352c', '#f0b45c', noc)} />
        <path className="kontura" d="M526 250V600M613 250V600M440 340H700" fill="none" />
        <path className="kontura" d="M420 190H740V250Q720 275 700 250Q680 275 660 250Q640 275 620 250Q600 275 580 250Q560 275 540 250Q520 275 500 250Q480 275 460 250Q440 275 420 250Z" fill="#384337" />
        <text x="560" y="233" textAnchor="middle" className="natpis" fill={mix('#eadac5', '#ff7a3d', noc)}>FRANŠIZA</text>
      </g>
      <g style={{ '--d': 24 }} className="dubina">
        <path className="kontura" d="M108 700Q122 560 100 420h34q-6 140 14 280z" fill="#5a4334" />
        <path className="kontura" d="M-50 330Q-70 230 20 220 20 130 120 140 190 90 240 170 330 180 300 270 330 350 240 370 190 440 110 410 10 440-10 380-60 380-50 330Z" fill={stop(LIST, sat)} />
        <path className="kontura tanka" d="M30 280q30-30 60 0M130 220q30-30 60 0M170 320q30-30 60 0M60 360q30-24 50 0" fill="none" />
        <path className="kontura tanka" d="M200 200Q360 330 520 180T760 170" fill="none" />
        {[[250, 236], [320, 260], [390, 252], [460, 218], [530, 173], [600, 145], [670, 145]].map(([x, y], i) => <g key={i}>
          <circle cx={x} cy={y + 14} r="42" fill={`url(#${id})`} opacity={noc} />
          <path className="kontura tanka" d={`M${x} ${y - 6}v8M${x - 9} ${y + 12}a9 11 0 1 0 18 0q0-8-9-10-9 2-9 10z`} fill={mix('#eadac5', '#ffc861', noc)} /></g>)}
      </g>
      <path className="kontura" d="M-20 690H740V880H-20Z" fill={stop(POD, sat)} />
      <path className="kontura tanka" d="M-20 740H740M120 690 60 860M330 690 310 860M540 690 580 860" fill="none" opacity=".35" />
      <g style={{ '--d': 38 }} className="dubina">
        <path className="kontura" d="M372 790V350h12v440" fill="#20261f" />
        <path className="kontura" d="M170 440Q210 330 378 318 546 330 586 440 560 424 534 440 508 424 482 440 456 424 430 440 404 424 378 440 352 424 326 440 300 424 274 440 248 424 222 440 196 424 170 440Z" fill="#ff5414" />
        <path className="kontura" d="M274 440Q300 340 378 318 456 340 482 440 456 424 430 440 404 424 378 440 352 424 326 440 300 424 274 440Z" fill="#eadac5" />
        {stolica(180)}{stolica(580, -1)}
        <path className="kontura" d="M366 640h24v150h-24zM310 800q68-26 136 0z" fill="#20261f" />
        <ellipse className="kontura" cx="378" cy="632" rx="128" ry="22" fill="#fffaf0" />
        <g {...dugme(() => setPije(!pije), 'Dopuni kafu')} data-on={pije}>
          <path className="kontura" d="M392 628q36 9 72 0z" fill="#eadac5" />
          <path className="kontura" d="M402 590h50v12q0 24-18 24h-14q-18 0-18-24zM452 596h6a8 8 0 0 1 0 17h-7" fill="#fffaf0" />
          <g className={`linija para scena ${pije ? 'jako' : ''}`}>{[414, 427, 440].map((x, i) => <path key={x} style={{ animationDelay: `${i * .35}s` }} d={`M${x} 580c-9-11 9-17 0-30`} />)}</g>
        </g>
        <path className="kontura" d="M306 582h40l-4 42h-32zM312 598h28" fill="#f0dc7a" />
      </g>
      <g style={{ '--d': 54 }} className="dubina">
        <g {...dugme(() => setPas(!pas), 'Pozdravi psa')}>
          <g className={`kontura kuce ${pas ? 'srecan' : ''}`}>
            <path className="kuce-rep" d="M212 800q34-6 34-40" fill="none" />
            <path d="M110 836v-50q0-46 40-52 60 4 66 60v42h-26v-18h-50v18z" fill="#7c5f4a" />
            <g className="kuce-glava"><path d="M78 716q2-38 44-38t44 40-34 46h-24q-34-2-38-22-2-20 8-26z" fill="#7c5f4a" /><path d="M136 682q34-8 40 30t-14 40q-20-16-26-70z" fill="#4a3a2f" /><circle cx="108" cy="712" r="3.500" fill="#000" /><path d="M70 736h12M96 748q8 6 16 0" /></g>
            <path d="M118 764q24 14 46-4" stroke="#ff5414" strokeWidth="9" fill="none" />
          </g>
          {pas && <g className="oblak"><path className="kontura" d="M24 580H250V642H120L104 664 96 642H24Z" fill="#fffaf0" /><text x="137" y="619" textAnchor="middle">Av! Ja ću vodu.</text></g>}
        </g>
      </g>
      <rect width="720" height="860" fill="#101812" opacity={noc * .18 * t} pointerEvents="none" />
    </svg>
  )
}
