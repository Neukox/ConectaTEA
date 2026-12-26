import type { ResumoDaEquipe, ResumoDaFamilia } from '../../domain/painel'
import type { ServicoDoPainel } from '../../domain/ServicoDoPainel'

const daEquipe: ResumoDaEquipe = {
  criancas: 8,
  sessoesDaSemana: 5,
  notaDasNotificacoes: 'nas últimas 24 horas',
  periodos: ['Últimos 3 meses', 'Últimos 6 meses'],
}

const daFamilia: ResumoDaFamilia = {
  proximaSessao: {
    id: 'lucas-9',
    data: '2025-05-15',
    titulo: 'Sessão com fonoaudióloga',
    horario: '15:00 – 15:50',
    profissional: 'Dra. Juliana Mendes',
    area: 'Fonoaudiologia',
  },
  atividades: [
    {
      id: '1',
      tipo: 'anotacao',
      titulo: 'Nova anotação compartilhada por Dra. Camila Rocha',
      nota: 'Evolução na comunicação',
      dia: 'Hoje',
      hora: '10:23',
    },
    {
      id: '2',
      tipo: 'sessao',
      titulo: 'Sessão realizada com Dra. Juliana Mendes',
      nota: 'Fonoaudiologia',
      dia: '12/05',
      hora: '16:40',
    },
    {
      id: '3',
      tipo: 'meta',
      titulo: 'Meta atualizada por Rafael Costa',
      nota: 'Rotina e autonomia',
      dia: '08/05',
      hora: '11:15',
    },
    {
      id: '4',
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
