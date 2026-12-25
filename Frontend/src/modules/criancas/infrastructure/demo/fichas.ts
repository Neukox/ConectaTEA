import camilaCiclo from '~/assets/avatar/camila-ciclo.webp'
import camilaResp from '~/assets/avatar/camila-resp.webp'
import carlos from '~/assets/avatar/carlos.webp'
import julianaResp from '~/assets/avatar/juliana-resp.webp'
import juliana from '~/assets/avatar/juliana.webp'
import lucas from '~/assets/avatar/lucas.webp'
import marianaLista from '~/assets/avatar/mariana-lista.webp'
import mariana from '~/assets/avatar/mariana.webp'
import rafaelResp from '~/assets/avatar/rafael-resp.webp'
import rafael from '~/assets/avatar/rafael.webp'
import type { Cadastro } from '../../domain/cadastro'
import type { FichaDaEquipe, FichaDaFamilia } from '../../domain/ficha'

const comum = {
  id: 'lucas-silva',
  nome: 'Lucas Silva',
  anos: 8,
  nascimento: '14/03/2017',
  genero: 'Masculino',
  diagnostico: 'TEA - Nível 1',
  status: 'Em acompanhamento',
  serie: '2º ano',
  escola: 'Escola regular',
  cidade: 'São Paulo - SP',
  foto: lucas,
  podeEditar: true,
  cuidado: [
    {
      nome: 'Mariana Silva',
      papel: 'Responsável (Mãe)',
      foto: mariana,
      area: 'familia',
    },
    {
      nome: 'Dra. Camila Rocha',
      papel: 'Psicóloga',
      foto: camilaCiclo,
      area: 'psicologia',
    },
    {
      nome: 'Rafael Costa',
      papel: 'Terapeuta Ocupacional',
      foto: rafael,
      area: 'terapia',
    },
    {
      nome: 'Juliana Mendes',
      papel: 'Fonoaudióloga',
      foto: juliana,
      area: 'fonoaudiologia',
    },
  ],
} satisfies Partial<FichaDaEquipe>

export const fichaDaEquipe: FichaDaEquipe = {
  ...comum,
  observacoes: [
    'Interessa-se por dinossauros,',
    'responde bem a rotinas visuais',
    'e atividades lúdicas.',
  ],
  responsaveis: [
    {
      nome: 'Mariana Silva',
      papel: 'Mãe  •  Responsável principal',
      telefone: '(11) 98765-4321',
      foto: marianaLista,
    },
    {
      nome: 'Carlos Silva',
      papel: 'Pai  •  Contato adicional',
      telefone: '(11) 91234-5678',
      foto: carlos,
    },
  ],
  atividades: [
    {
      tipo: 'sessao',
      titulo: ['Sessão realizada'],
      nota: 'Com Dra. Camila Rocha',
      quando: 'Hoje  •  10:24',
    },
    {
      tipo: 'anotacao',
      titulo: ['Nova anotação'],
      nota: 'Dra. Camila Rocha',
      quando: 'Ontem  •  16:32',
    },
    {
      tipo: 'meta',
      titulo: ['Meta atualizada'],
      nota: 'Comunicação e linguagem',
      quando: '13/05  •  14:18',
    },
    {
      tipo: 'familia',
      titulo: ['Responsável enviou uma', 'observação'],
      nota: 'Mariana Silva',
      quando: '12/05  •  19:45',
    },
  ],
  sessoes: [
    {
      hora: '10:00',
      nome: 'Dra. Camila Rocha',
      tipo: 'Acompanhamento psicológico',
      data: 'Qui, 15/05',
      foto: camilaCiclo,
    },
    {
      hora: '14:00',
      nome: 'Juliana Mendes',
      tipo: 'Fonoaudiologia',
      data: 'Sex, 16/05',
      foto: juliana,
    },
    {
      hora: '16:00',
      nome: 'Rafael Costa',
      tipo: 'Terapia ocupacional',
      data: 'Seg, 19/05',
      foto: rafael,
    },
  ],
}

export const fichaDaFamilia: FichaDaFamilia = {
  ...comum,
  interesses: ['Dinossauros, música,', 'atividades lúdicas e jogos.'],
  equipe: [
    { nome: 'Dra. Camila Rocha', area: 'Psicóloga', foto: camilaResp },
    { nome: 'Juliana Mendes', area: 'Fonoaudióloga', foto: julianaResp },
    { nome: 'Rafael Costa', area: 'Terapeuta Ocupacional', foto: rafaelResp },
  ],
  sessoes: [
    {
      dia: ['QUI', '15'],
      mes: 'MAI',
      area: 'Psicologia',
      nome: 'Dra. Camila Rocha',
      local: 'Clínica Crescer',
      horario: '10:00 – 11:00',
      foto: camilaResp,
    },
    {
      dia: ['SEX', '16'],
      mes: 'MAI',
      area: 'Fonoaudiologia',
      nome: 'Juliana Mendes',
      local: 'Espaço Desenvolver',
      horario: '14:00 – 15:00',
      foto: julianaResp,
    },
    {
      dia: ['SEG', '19'],
      mes: 'MAI',
      area: 'Terapia Ocupacional',
      nome: 'Rafael Costa',
      local: 'Instituto Abraçar',
      horario: '16:00 – 17:00',
      foto: rafaelResp,
    },
  ],
  atividades: [
    {
      tipo: 'evolucao',
      titulo: 'Evolução na comunicação',
      nota: 'Dra. Camila Rocha  •  Psicologia',
      quando: 'Hoje  •  10:24',
    },
    {
      tipo: 'sessao',
      titulo: 'Sessão com foco em rotina',
      nota: 'Rafael Costa  •  Terapia Ocupacional',
      quando: '12/05  •  16:40',
    },
    {
      tipo: 'grupo',
      titulo: 'Participação em atividade em grupo',
      nota: 'Juliana Mendes  •  Fonoaudiologia',
      quando: '08/05  •  11:15',
    },
  ],
}

/** O cadastro de onde saem os textos da ficha do Lucas. */
export const cadastroDoLucas: Cadastro = {
  nome: 'Lucas Silva',
  nascimento: '2017-03-14',
  genero: 'Masculino',
  diagnostico: 'TEA',
  nivel: '1',
  serie: '2º ano',
  escola: 'Escola regular',
  cidade: 'São Paulo',
  uf: 'SP',
  areas: ['Comunicação e linguagem', 'Interação social'],
  interesses: ['Dinossauros', 'música', 'atividades lúdicas', 'jogos'],
  observacoes:
    'Interessa-se por dinossauros, responde bem a rotinas visuais e atividades lúdicas.',
}
