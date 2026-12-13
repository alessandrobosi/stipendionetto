import { FAQ } from '../content/faq'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="titolo-faq" className="mx-auto max-w-3xl px-5 pb-24">
      <h2 id="titolo-faq" className="text-center text-3xl font-bold tracking-tight md:text-4xl">
        Domande frequenti 🤔
      </h2>
      <p className="mt-2 text-center text-muted">Tutto quello che la busta paga non ti spiega.</p>
      <div className="mt-8 space-y-3">
        {FAQ.map((f) => (
          <details key={f.domanda} className="group glass rounded-2xl p-0 open:border-lime/40">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
              <h3 className="text-base md:text-lg">{f.domanda}</h3>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-lime transition group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-white/80">{f.risposta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
