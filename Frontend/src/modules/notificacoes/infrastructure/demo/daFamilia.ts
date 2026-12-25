import type { AvisoDaFamilia } from '../../domain/notificacao'

export const avisosDaFamilia: AvisoDaFamilia[] = [
  {
    id: '1',
    tipo: 'nova',
    titulo: 'Nova anotação compartilhada',
    texto: [
      '*Dra. Camila Rocha* compartilhou uma nova anotação sobre o Lucas.',
    ],
    nota: 'Evolução na comunicação',
    dia: 'Hoje',
    hora: '10:23',
    lida: false,
  },
  {
    id: '2',
    tipo: 'atualizada',
    titulo: 'Anotação compartilhada atualizada',
    texto: [
      '*Dra. Juliana Mendes* atualizou uma anotação compartilhada do Lucas.',
    ],
    nota: 'Sessão de fonoaudiologia',
    dia: '12/05',
    hora: '16:40',
    lida: false,
  },
  {
    id: '3',
    tipo: 'removida',
    titulo: 'Anotação compartilhada removida',
    texto: [
      '*Rafael Costa* removeu uma anotação que havia sido compartilhada',
      'sobre o Lucas.',
    ],
    dia: '08/05',
    hora: '11:15',
    lida: true,
  },
  {
    id: '4',
    tipo: 'compartilhada',
    titulo: 'Visibilidade alterada para compartilhada',
    texto: [
      '*Dra. Camila Rocha* alterou a visibilidade de uma anotação para',
      'compartilhada com você sobre o Lucas.',
    ],
    nota: 'Rotina e autonomia',
    dia: '07/05',
    hora: '09:20',
    lida: true,
  },
  {
    id: '5',
    tipo: 'privada',
    titulo: 'Visibilidade alterada de compartilhada para privada',
    texto: [
      '*Dra. Juliana Mendes* alterou a visibilidade de uma anotação que',
      'estava compartilhada sobre o Lucas.',
    ],
    dia: '05/05',
    hora: '14:18',
    lida: false,
  },
]
