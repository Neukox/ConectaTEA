/** Fonte da data atual. A demonstração usa um dia fixo; a versão com API usa o relógio real. */
export interface Relogio {
  /** Dia de hoje em `AAAA-MM-DD`. */
  hoje: () => string
}
