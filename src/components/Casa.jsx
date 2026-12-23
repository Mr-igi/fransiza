import { useId } from 'react'

// Čaša sa slojevima. Puni se kad je roditelj .ziva aktivan ili kad je puna={true}.
const oblici = {
  espreso: { d: 'M50 105H150V135Q150 187 115 187H85Q50 187 50 135Z', v: 105, n: 187, jos: 'M150 118h12a18 18 0 0 1 0 36h-15M28 199Q100 216 172 199Z' },
  solja: { d: 'M34 85H160V112Q160 187 115 187H80Q34 187 34 112Z', v: 85, n: 187, jos: 'M160 98h12a22 22 0 0 1 0 44h-18M18 199Q98 218 178 199Z' },
  fildzan: { d: 'M58 110H142Q140 187 112 187H88Q60 187 58 110Z', v: 110, n: 187, jos: 'M34 199Q100 216 166 199Z' },
  visoka: { d: 'M58 45H142L132 207H68Z', v: 45, n: 207, jos: '' },
  cinija: { d: 'M38 125H162Q160 192 118 192H82Q40 192 38 125Z', v: 125, n: 192, jos: 'M78 192v10h44v-10' },
  krigla: { d: 'M46 60H132V201Q132 207 126 207H52Q46 207 46 201Z', v: 60, n: 207, jos: 'M132 85h16a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-16M68 105v75M89 105v75M110 105v75' },
  flasa: { d: 'M88 28H112V72Q131 90 131 112V199Q131 207 123 207H77Q69 207 69 199V112Q69 90 88 72Z', v: 40, n: 207, jos: 'M85 18h30v10H85ZM69 130h62M69 172h62' },
  vino: { d: 'M66 35H134Q148 122 100 126Q52 122 66 35Z', v: 35, n: 126, jos: 'M100 126V201M70 207Q100 194 130 207Z' },
  koktel: { d: 'M32 55H168L100 132Z', v: 55, n: 132, jos: 'M100 132V201M70 207Q100 194 130 207Z' },
}

export default function Casa({ casa, slojevi, toplo, slag, sladoled, led, slamka, limun, mehurici, puna = false, oznake = false }) {
  const id = useId()
  const o = oblici[casa]
  // Nepoznata čaša u podacima ne sme da obori stranicu ni da promeni visinu kartice
  if (!o || !slojevi) return <svg className="casa" viewBox={oznake ? '0 0 290 230' : '0 0 200 230'} aria-hidden="true" />
  const visina = o.n - o.v
  let y = o.n
  const s = slojevi.map(([boja, udeo, naziv]) => { const h = visina * udeo; y -= h; return { boja, naziv, y, h } })
  const vrh = y
  return (
    <svg className={`casa ${puna ? 'puna' : ''}`} viewBox={oznake ? '0 0 290 230' : '0 0 200 230'} aria-hidden="true">
      <defs><clipPath id={id}><path d={o.d} /></clipPath></defs>
      {slamka && <path className="linija" d="M112 190 132 14h18" />}
      <g clipPath={`url(#${id})`}>
        <g className="tecnost">
          {s.map((l, i) => <g key={i} className="sloj" style={{ animationDelay: `${i * 130}ms` }}>
            <rect x="0" y={l.y} width="200" height={l.h + (i ? 1 : 30)} fill={l.boja} />
            {i === s.length - 1 && <path className="talas" d={`M-60 ${l.y + 1}q25-9 50 0t50 0 50 0 50 0 50 0 50 0v6H-60Z`} fill={l.boja} />}
          </g>)}
          {led && <g className="linija led"><rect x="74" y={vrh + 12} width="24" height="24" rx="4" transform={`rotate(-14 86 ${vrh + 24})`} /><rect x="102" y={vrh + 26} width="22" height="22" rx="4" transform={`rotate(18 113 ${vrh + 37})`} /></g>}
          {mehurici && [68, 84, 100, 116].map((x, i) => <circle key={x} className="mehur" cx={x} cy={o.n - 14} r={2 + i % 2} style={{ animationDelay: `${i * .45}s` }} />)}
        </g>
      </g>
      <path className="linija" d={o.d} />
      {o.jos && <path className="linija" d={o.jos} />}
      {slag && <g className="linija kapa" fill="#fffaf0"><path fill="#fffaf0" d={`M56 ${o.v}q-12-22 14-26 0-22 22-22 2-18 14-26 0 16 10 22 18 4 16 26 24 4 12 26Z`} /><path d={`M74 ${o.v - 24}q28 12 56-4M92 ${o.v - 46}q14 8 26-2`} /></g>}
      {sladoled && <g className="linija kapa"><path fill="#f3e3cb" d={`M62 ${o.v}a38 38 0 0 1 76 0q-9 12-19 2-9 12-19 0-10 12-19-2-10 10-19 0Z`} /><path d={`M80 ${o.v - 14}q4-12 14-15`} /></g>}
      {limun && <g className="linija kriska"><circle cx={casa === 'koktel' ? 152 : 62} cy={o.v} r="19" fill="#f0dc7a" /><path d={casa === 'koktel' ? 'M152 38v34M135 55h34' : `M62 ${o.v - 17}v34M45 ${o.v}h34`} /></g>}
      {toplo && <g className="linija para">{[82, 100, 118].map((x, i) => <path key={x} style={{ animationDelay: `${i * .35}s` }} d={`M${x} ${o.v - 14}c-9-11 9-17 0-30`} />)}</g>}
      {oznake && <g className="oznake">{s.map((l, i) => {
        const ty = l.y + l.h / 2
        return <g key={i}><path className="linija" d={`M${casa === 'flasa' || casa === 'vino' ? 120 : 122} ${ty}H205`} strokeDasharray="2 5" /><text x="211" y={ty + 5}>{l.naziv}</text></g>
      })}</g>}
    </svg>
  )
}
