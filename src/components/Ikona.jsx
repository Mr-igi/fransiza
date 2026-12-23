import { useEffect, useRef } from 'react'

// Sopstveni set ikonica: mreža 64×64, linija 1.4, zaobljeni krajevi.
// Klase i-* su delovi koji se pokreću kad je roditelj .ziva pod mišem, u fokusu ili .on
const para = <g className="i-para"><path d="M26 17c-3-4 3-5 0-9" /><path d="M36 17c-3-4 3-5 0-9" /></g>

const crtezi = {
  solja: <>{para}<path d="M13 25h36v9c0 11-6 17-13 17h-10c-7 0-13-6-13-17z" /><path d="M49 29h4a6.500 6.500 0 0 1 0 13h-5" /><path d="M9 56h44" /></>,
  zrno: <><g className="i-levo"><path d="M34 9C20 8 10 20 11 33c1 12 9 21 19 22 4-8-3-14-1-23s8-13 5-23z" /></g><g className="i-desno"><path d="M38 9c10 3 16 13 15 25-1 11-8 20-18 21 4-9-3-14-1-22s8-14 4-24z" /></g></>,
  basta: <><g className="i-klati"><path d="M8 27C11 14 21 8 32 8s21 6 24 19z" /><path d="M24 27c0-9 3-16 8-19 5 3 8 10 8 19" /><path d="M32 5v3" /></g><path d="M32 27v29" /><path d="M20 42h24M24 56h16" /><path d="M9 56V43M9 49h8v7M55 56V43M55 49h-8v7" /></>,
  laptop: <><path d="M14 46V22a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v24" /><path d="M7 46h50l-3 7H10z" /><path d="M27 49.500h10" /><g className="i-signal"><path d="M29.500 38.500a3.500 3.500 0 0 1 5 0" /><path d="M26 34.500a8.500 8.500 0 0 1 12 0" /><path d="M22.500 30.500a13.500 13.500 0 0 1 19 0" /></g></>,
  pas: <><g className="i-rep"><path d="M50 40c5-2 7-7 5-12" /></g><path d="M34 33c5 1 10 1 14 4 3 2 3 6 3 10v9h-6v-9H29v9h-6V36" /><g className="i-glava"><path d="M12 24c0-6 5-10 11-10s9 4 9 10-3 11-9 11h-3c-3 0-4-2-7-3-3 0-4-2-4-4s1-4 3-4z" /><path d="M25 14c5-2 10 2 10 7s-2 7-4 7-4-6-6-14z" /><path d="M18 22v.5M9 27h3" /></g></>,
  balon: <><g className="i-leti"><path d="M32 6c9 0 15 7 15 15 0 9-8 16-15 18-7-2-15-9-15-18C17 13 23 6 32 6z" /><path d="M29.500 42.500 32 39l2.500 3.500z" /><path d="M24 19c0-4 3-7 6-7" /><path d="M32 43c-4 5 4 8 0 15" /></g></>,
  kuca: <><path d="M9 30 32 11l23 19" /><path d="M15 26v29h34V26" /><g className="i-vrata"><path d="M26 55V37h12v18" /><path d="M35 46v1" /></g><path d="M43 20v-8h5v12" /></>,
  pin: <><g className="i-skok"><path d="M32 7c10 0 17 7 17 16 0 12-12 20-17 30-5-10-17-18-17-30C15 14 22 7 32 7z" /><circle cx="32" cy="23" r="6" /></g><path d="M22 55c-5 .6-8 1.500-8 2.500 0 1.600 8 3 18 3s18-1.400 18-3c0-1-3-1.900-8-2.500" /></>,
  sat: <><circle cx="32" cy="32" r="23" /><g className="i-kazaljka"><path d="M32 32V16" /></g><g className="i-kazaljka2"><path d="M32 32l9 6" /></g><path d="M32 9v3M32 52v3M9 32h3M52 32h3" /></>,
  telefon: <><g className="i-zvoni"><path d="M21 9l7 12-5 5c2 7 8 13 15 15l5-5 12 7c0 6-4 11-10 11C26 53 11 38 11 19c0-6 4-10 10-10z" /></g><g className="i-signal"><path d="M37 20a9 9 0 0 1 7 7" /><path d="M38 12a17 17 0 0 1 14 14" /></g></>,
  uticnica: <><g className="i-utikac"><path d="M22 8v11M36 8v11" /><path d="M16 19h26v8c0 8-5 13-13 13s-13-5-13-13z" /></g><path d="M29 40v7c0 6 4 9 10 9s10-3 10-9v-7" /><path className="i-signal" d="M49 34v-6M43 33l-1-1M55 33l2-2" /></>,
  auto: <><g className="i-vozi"><path d="M7 43v-9l7-3 6-11h20l9 11 8 3v9h-6M20 43h23M13 43H7" /><path d="M31 20v11M14 31h35" /></g><g className="i-tocak"><circle cx="17" cy="43" r="5" /><path d="M17 39v8" /></g><g className="i-tocak"><circle cx="47" cy="43" r="5" /><path d="M47 39v8" /></g><path className="i-put" d="M5 54h12M23 54h16M45 54h14" /></>,
  bus: <><g className="i-vozi"><path d="M7 44V19a5 5 0 0 1 5-5h40a5 5 0 0 1 5 5v25h-6M23 44h18M13 44H7" /><path d="M7 31h50M22 14v17M37 14v17" /></g><g className="i-tocak"><circle cx="18" cy="44" r="5" /><path d="M18 40v8" /></g><g className="i-tocak"><circle cx="46" cy="44" r="5" /><path d="M46 40v8" /></g><path className="i-put" d="M5 55h12M23 55h16M45 55h14" /></>,
  patika: <><g className="i-korak"><path d="M9 25c4 3 9 2 12-3l14 14c5 4 19 2 20 11H9z" /><path d="M9 47v5h46v-5" /><path d="M27 28l-4 4M31 32l-4 4M35 36l-4 4" /></g><path className="i-put" d="M7 58h10M23 58h14M43 58h14" /></>,
  ljudi: <><g className="i-nazdravi"><circle cx="19" cy="18" r="7" /><path d="M7 53V41c0-7 5-11 12-11 5 0 9 2 11 6" /></g><g className="i-nazdravi2"><circle cx="45" cy="18" r="7" /><path d="M57 53V41c0-7-5-11-12-11-5 0-9 2-11 6" /></g><path d="M25 42h14v5c0 4-3 6-7 6s-7-2-7-6zM39 44h2a2.500 2.500 0 0 1 0 5h-2" /></>,
  lampa: <><g className="i-klati"><path d="M32 4v14" /><path d="M27 18h10l11 17H16z" /><path d="M27 35a5 5 0 0 0 10 0" /></g><g className="i-signal"><path d="M32 46v9M21 44l-5 8M43 44l5 8" /></g></>,
  kartica: <><g className="i-klati"><path d="M10 16h44a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3zM7 26h50M14 39h11" /></g></>,
  caj: <>{para}<path d="M12 25h36v14c0 8-5 13-12 13H24c-7 0-12-5-12-13z" /><path d="M48 29h4a6 6 0 0 1 0 12h-4" /><g className="i-klati"><path d="M24 25v11" /><path d="M20 36h8v8h-8z" /></g></>,
  limun: <g className="i-okret"><circle cx="32" cy="32" r="23" /><circle cx="32" cy="32" r="18" /><path d="M32 32V14M32 32l15.600-9M32 32l15.600 9M32 32v18M32 32l-15.600 9M32 32l-15.600-9" /></g>,
  pivo: <><path d="M14 24v28a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V24" /><path d="M42 29h6a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-6" /><g className="i-skok"><path d="M14 27c-6-2-6-10 1-11 1-7 10-9 14-4 6-3 13 1 12 7 5 2 4 8-1 8z" /></g><path d="M22 34v13M28 34v13M34 34v13" /></>,
  koktel: <><path d="M9 15h42L30 37z" /><path d="M30 37v18M20 56h20" /><g className="i-klati"><path d="M38 28 50 6" /><circle cx="46" cy="14" r="4" /></g><path d="M16 22h28" /></>,
  instagram: <><rect x="11" y="11" width="42" height="42" rx="12" /><g className="i-okret"><circle cx="32" cy="32" r="10" /><path d="M32 22a10 10 0 0 1 8.700 5" /></g><path d="M44 20v.5" /></>,
  kasika: <g className="i-klati"><ellipse cx="32" cy="17" rx="9" ry="12" /><path d="M32 29v29M27 13c0-3 2-5 4-5" /></g>,
  strelica: <><g className="i-korakx"><path d="M10 32h42M38 18l14 14-14 14" /></g></>,
}

export default function Ikona({ ime, className = '', ...p }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.querySelectorAll('path,circle,rect,ellipse').forEach((n) => n.setAttribute('pathLength', 1))
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('crta'); io.disconnect() }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [ime])
  return <svg ref={ref} className={`ikona ${className}`} viewBox="0 0 64 64" aria-hidden="true" {...p}>{crtezi[ime]}</svg>
}
