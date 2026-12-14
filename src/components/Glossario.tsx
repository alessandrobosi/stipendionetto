import { useT } from '../i18n'

/** Glossario dei termini italiani della busta paga, solo nelle versioni in lingua straniera */
export function Glossario() {
  const g = useT().glossario
  if (!g) return null
  return (
    <section id="glossario" aria-labelledby="titolo-glossario" className="mx-auto max-w-6xl scroll-mt-6 px-5 pb-20">
      <h2 id="titolo-glossario" className="text-4xl md:text-5xl">{g.titolo}</h2>
      <p className="mt-2 text-muted">{g.sottotitolo}</p>
      <dl className="mt-8 grid gap-x-10 md:grid-cols-2">
        {g.voci.map((v) => (
          <div key={v.termine} className="border-t border-line py-5">
            <dt lang="it" className="font-display text-base font-semibold text-lime">{v.termine}</dt>
            <dd className="mt-1 text-sm text-paper/80">{v.spiegazione}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
