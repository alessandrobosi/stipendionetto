import { useEffect, useRef, useState } from 'react'

/** Anima un numero verso il valore target (easing out-cubic). */
export function useAnimatedNumber(target: number, durata = 500): number {
  const [valore, setValore] = useState(target)
  const da = useRef(target)

  useEffect(() => {
    const ridotto = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const ms = ridotto ? 0 : durata
    const inizio = performance.now()
    const partenza = da.current
    let frame = 0
    const step = (t: number) => {
      const p = ms === 0 ? 1 : Math.min(1, (t - inizio) / ms)
      const v = partenza + (target - partenza) * (1 - Math.pow(1 - p, 3))
      da.current = v
      setValore(v)
      if (p < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, durata])

  return valore
}
