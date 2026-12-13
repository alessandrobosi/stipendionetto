import { useT } from '../i18n'
import { ListaFaq } from './PagineSeo'

export function Faq() {
  const t = useT()
  return <ListaFaq faq={t.faq.lista()} titolo={t.faq.titolo} />
}
