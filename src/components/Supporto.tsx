import { useT } from '../i18n'
import { linkCaffe } from '../lib/sito'

/** Box discreto per sostenere il sito con un caffè, al posto della pubblicità. Solo un link: niente widget o script esterni. */
export function Supporto() {
  const s = useT().supporto
  const href = linkCaffe()
  if (!href) return null
  return (
    <section aria-labelledby="titolo-supporto" className="mx-auto max-w-6xl px-5 pb-20">
      <div className="flex flex-col items-start gap-4 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="titolo-supporto" className="text-2xl">{s.titolo}</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted">{s.testo}</p>
        </div>
        <a
          href={href}
          data-ev-nome="caffe"
          target="_blank"
          rel="noopener"
          className="inline-flex shrink-0 items-center gap-2 rounded-md border border-paper/30 px-5 py-2.5 text-sm font-semibold transition hover:border-lime hover:text-lime"
        >
          {s.cta}
        </a>
      </div>
    </section>
  )
}
