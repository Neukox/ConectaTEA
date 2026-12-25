import anaNotif from '~/assets/avatar/ana-notif.webp'
import carlosNotif from '~/assets/avatar/carlos-notif.webp'
import julianaNotif from '~/assets/avatar/juliana-notif.webp'
import rafaelNotif from '~/assets/avatar/rafael-notif.webp'
import type { NotificacaoDaEquipe } from '../../domain/notificacao'

export const notificacoesDaEquipe: NotificacaoDaEquipe[] = [
  {
    id: '1',
    tipo: 'nova',
    foto: julianaNotif,
    titulo: [
      '*Juliana Mendes* compartilhou uma nova *anotação*',
      'sobre *Lucas Silva.*',
    ],
    texto: [
      'Incluiu observações sobre a comunicação durante a atividade',
      'de grupo.',
    ],
    dia: 'Hoje',
    hora: '10:24',
    lida: false,
  },
  {
    id: '2',
    tipo: 'atualizada',
    foto: rafaelNotif,
    titulo: [
      '*Rafael Costa* atualizou uma *anotação compartilhada*',
      'sobre *Pedro.*',
    ],
    texto: ['Adicionou novas estratégias de coordenação motora fina.'],
    dia: 'Hoje',
    hora: '09:15',
    lida: false,
  },
  {
    id: '3',
    tipo: 'visibilidade',
    foto: anaNotif,
    titulo: [
      '*A visibilidade* de uma *anotação* foi *alterada para*',
      '*compartilhada* por *Ana Clara.*',
    ],
    texto: [
      'A anotação sobre Sofia agora está visível para toda a equipe',
      'multiprofissional.',
    ],
    dia: 'Ontem',
    hora: '16:42',
    lida: false,
  },
  {
    id: '4',
    tipo: 'removida',
    foto: carlosNotif,
    titulo: [
      'Uma *anotação compartilhada* foi *removida* por',
      '*Carlos Ferreira.*',
    ],
    texto: ['A anotação sobre Lucas Silva foi removida da área compartilhada.'],
    dia: 'Ontem',
    hora: '14:20',
    lida: false,
  },
  {
    id: '5',
    tipo: 'sessao',
    foto: julianaNotif,
    titulo: [
      '*Juliana Mendes* compartilhou uma nova *anotação*',
      'sobre *Sofia.*',
    ],
    texto: ['Registro da sessão de regulação emocional.'],
    dia: '14/05',
    hora: '16:32',
    lida: true,
  },
  {
    id: '6',
    tipo: 'equipe',
    foto: rafaelNotif,
    titulo: ['*Rafael Costa* adicionou um novo *compartilhamento*'],
    texto: [
      'A anotação sobre Pedro agora também está visível para a',
      'fonoaudióloga da equipe.',
    ],
    dia: '14/05',
    hora: '11:18',
    lida: true,
  },
]
