import { useEffect, useState } from 'react'
import { formatEuro } from '../lib/format'

/** Barra fissa su mobile con il risultato, visibile solo quando la card del risultato è fuori schermo. */
export function MobileBar({ valore, etichetta }: { valore: number; etichetta: string }) {
  const [visibile, setVisibile] = useState(false)

  useEffect(() => {
    const card = document.getElementById('risultato')
    const form = document.getElementById('calcolatore')
    if (!card || !form || !('IntersectionObserver' in window)) return
    let cardVisibile = true
    let formVisibile = true
    const aggiorna = () => setVisibile(formVisibile && !cardVisibile)
    const oc = new IntersectionObserver(([e]) => {
      cardVisibile = e.isIntersecting
      aggiorna()
    })
    const of = new IntersectionObserver(([e]) => {
      formVisibile = e.isIntersecting
      aggiorna()
    })
    oc.observe(card)
    of.observe(form)
    return () => {
      oc.disconnect()
      of.disconnect()
    }
  }, [])

  return (
    <a
      href="#risultato"
      aria-hidden={!visibile}
      tabIndex={visibile ? 0 : -1}
      className={`fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-2xl border border-lime/40 bg-ink/90 px-5 py-3 shadow-[0_0_40px_-10px] shadow-lime/60 backdrop-blur-xl transition duration-300 lg:hidden ${
        visibile ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'
      }`}
    >
      <span className="text-xs text-muted">{etichetta}</span>
      <span className="font-display text-2xl font-bold text-lime tabular-nums">{formatEuro(valore)}</span>
    </a>
  )
}
