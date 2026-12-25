import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'

afterEach(cleanup)

// O jsdom não implementa rolagem.
window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}

// O convite do treinamento aparece só na primeira visita; os testes partem de quem já o viu.
beforeEach(() => {
  localStorage.setItem('conectatea.treino.visto.profissional', 'sim')
  localStorage.setItem('conectatea.treino.visto.responsavel', 'sim')
})
