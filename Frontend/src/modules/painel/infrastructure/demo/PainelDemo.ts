import lucas from '~/assets/avatar/lucas-resp.webp'
import type { ResumoDaEquipe, ResumoDaFamilia } from '../../domain/painel'
import type { ServicoDoPainel } from '../../domain/ServicoDoPainel'

const daEquipe: ResumoDaEquipe = { criancas: 8, sessoesDaSemana: 5 }

const daFamilia: ResumoDaFamilia = {
  crianca: { nome: 'Lucas Silva', anos: 8, foto: lucas },
  proximaSessao: {
    data: '2025-05-15',
    titulo: 'Sessão com fonoaudióloga',
    horario: '15:00 – 15:50',
    profissional: 'Dra. Juliana Mendes',
    area: 'Fonoaudiologia',
  },
  atividades: [
    {
      tipo: 'anotacao',
      titulo: 'Nova anotação compartilhada por Dra. Camila Rocha',
      nota: 'Evolução na comunicação',
      dia: 'Hoje',
      hora: '10:23',
    },
    {
      tipo: 'sessao',
      titulo: 'Sessão realizada com Dra. Juliana Mendes',
      nota: 'Fonoaudiologia',
      dia: '12/05',
      hora: '16:40',
    },
    {
      tipo: 'meta',
      titulo: 'Meta atualizada por Rafael Costa',
      nota: 'Rotina e autonomia',
      dia: '08/05',
      hora: '11:15',
    },
    {
      tipo: 'progresso',
      titulo: 'Progresso compartilhado em Interação social',
      nota: '2 de 4 marcos concluídos',
      dia: '07/05',
      hora: '09:20',
    },
  ],
}

export class PainelDemo implements ServicoDoPainel {
  async obterResumoDaEquipe() {
    return daEquipe
  }

  async obterResumoDaFamilia() {
    return daFamilia
  }
}
