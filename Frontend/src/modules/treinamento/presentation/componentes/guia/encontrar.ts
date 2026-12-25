import { EVENTO_ABA } from '~/shared/ui/useAbas'

const visivel = (el: Element) => {
  const r = el.getBoundingClientRect()
  return (
    r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'
  )
}

/** Encontra o item do passo; se ele estiver em outra aba do celular, abre a aba. */
export function encontrar(nome: string) {
  const itens = [
    ...document.querySelectorAll<HTMLElement>(`[data-treino="${nome}"]`),
  ]
  const achado = itens.findLast(visivel)
  if (achado) return achado
  const aba = itens[0]
    ?.closest('[class*="aba--"]')
    ?.className.match(/aba--([\w-]+)/)?.[1]
  if (aba) document.dispatchEvent(new CustomEvent(EVENTO_ABA, { detail: aba }))
  return null
}
