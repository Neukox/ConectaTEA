import type {
  LinkDoPassaporte,
  SecaoDoPassaporte,
} from '../../domain/passaporte'

export const secoesIniciais: SecaoDoPassaporte[] = [
  {
    id: 'comunico',
    itens: [
      'Falo frases curtas',
      'Aponto quando não acho a palavra',
      'Entendo melhor com figuras',
    ],
    visivel: true,
  },
  {
    id: 'gosto',
    itens: ['Dinossauros', 'Música', 'Jogos de encaixe'],
    visivel: true,
  },
  {
    id: 'incomoda',
    itens: ['Barulho alto de repente', 'Mudança sem aviso', 'Toque sem avisar'],
    visivel: true,
  },
  {
    id: 'acalma',
    itens: [
      'Respirar fundo com alguém',
      'Um canto mais quieto',
      'Meu dinossauro verde',
    ],
    visivel: true,
  },
  {
    id: 'ajudar',
    itens: [
      'Avise antes de trocar de atividade',
      'Dê uma instrução por vez',
      'Espere minha resposta',
    ],
    visivel: true,
  },
  { id: 'saude', itens: ['Alergia a amendoim'], visivel: false },
]

/** Acesso já criado, para a tela mostrar como se acompanha e se encerra um link. */
export const linksIniciais: LinkDoPassaporte[] = [
  {
    id: 'K7F2-9QDM',
    codigo: 'K7F2-9QDM',
    final: '9QDM',
    destino: 'Escola',
    ate: '14 de junho de 2025',
  },
]
