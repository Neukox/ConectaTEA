/** Retrato com a inicial, para quem ainda não tem foto. */
export function retrato(nome: string) {
  const letra = encodeURIComponent((nome.trim()[0] ?? '?').toUpperCase())
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23d9ebff'/%3E%3Ctext x='40' y='53' font-family='sans-serif' font-size='36' font-weight='700' text-anchor='middle' fill='%230055e6'%3E${letra}%3C/text%3E%3C/svg%3E`
}
