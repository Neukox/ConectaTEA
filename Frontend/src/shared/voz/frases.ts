/**
 * Divide um texto em frases, para reaproveitar gravações entre leituras diferentes. "Dra. Camila"
 * continua junto, porque a abreviação não termina a frase.
 */
export const emFrases = (texto: string): string[] =>
  texto
    .replace(/\s+/g, ' ')
    .replace(/\s*(\.{3}|…)/g, '.')
    .replace(/([?!])\./g, '$1')
    .replace(/\.{2,}/g, '.')
    .replace(/([.!?]”?) (?=[A-ZÀ-Ý“0-9])/g, '$1\n')
    .replace(/\b(Dra?|Sra?)\.\n/g, '$1. ')
    .split('\n')
    .map((f) => f.trim())
    .filter(Boolean)
