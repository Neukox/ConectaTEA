import { EVENTO_FECHAR } from '~/shared/ui/eventos'

export const fecharPaineis = () =>
  document.dispatchEvent(new Event(EVENTO_FECHAR))
