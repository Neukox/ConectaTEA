import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'

export interface Passo {
  /** Tela em que o passo acontece. */
  rota: string
  /** Valor de `data-treino` do elemento destacado; sem ele, o balão fica no centro. */
  alvo?: string
  titulo: string
  texto: string
  /** Texto do pedido quando a própria pessoa precisa tocar no item destacado. */
  faca?: string
}

export interface Licao {
  id: string
  titulo: string
  resumo: string
  /** O que o Capi diz ao chegar nesta parte da visita guiada. */
  abertura: string
  passos: Passo[]
  /** Usa a criança fictícia, por isso só existe para quem visita sem ter conta. */
  soNaSimulacao?: true
}

const { prof, resp } = rotas

export const licoes: Record<Perfil, Licao[]> = {
  profissional: [
    {
      id: 'prof-inicio',
      titulo: 'Conhecer o seu painel',
      resumo: 'Onde ver o que importa no seu dia.',
      abertura:
        'Vamos lá! A primeira parada é o seu painel, onde o dia começa.',
      passos: [
        {
          rota: prof.dashboard,
          alvo: 'indicadores',
          titulo: 'Seu dia em quatro números',
          texto:
            'Estes quatro números resumem o seu dia: as crianças que você acompanha, as metas ativas, as sessões da semana e os avisos novos. Toque em qualquer um para ver a lista completa.',
        },
        {
          rota: prof.dashboard,
          alvo: 'proximas-sessoes',
          titulo: 'Quem você atende agora',
          texto:
            'Aqui estão os atendimentos de hoje, em ordem de horário. O que está acontecendo agora fica marcado, para você entrar nele com um toque.',
        },
        {
          rota: prof.dashboard,
          alvo: 'menu',
          titulo: 'O menu está sempre aqui',
          texto:
            'E este é o menu. Por ele você chega a qualquer parte do ConectaTEA. No celular e no tablet, ele fica embaixo, perto do polegar.',
        },
      ],
    },
    {
      id: 'prof-crianca',
      titulo: 'Conhecer a ficha da criança',
      resumo: 'Os dados, a família e a equipe em um lugar.',
      abertura: 'Agora, a ficha da criança. Tudo sobre ela fica reunido aqui.',
      soNaSimulacao: true,
      passos: [
        {
          rota: prof.crianca,
          alvo: 'resumo-da-crianca',
          titulo: 'Uma ficha por criança',
          texto:
            'Este é o Lucas, uma criança fictícia. No topo ficam a idade, o diagnóstico e a situação do acompanhamento.',
        },
        {
          rota: prof.crianca,
          alvo: 'convidar-familia',
          titulo: 'Convide a família',
          texto:
            'Para a família participar, você convida pelo e-mail. A pessoa recebe um código e um QR Code, e só ela consegue usar.',
        },
      ],
    },
    {
      id: 'prof-sessao',
      titulo: 'Registrar uma sessão',
      resumo: 'Do horário marcado ao registro pronto.',
      abertura: 'Agora vamos ao coração do seu trabalho: registrar uma sessão.',
      passos: [
        {
          rota: prof.sessoes,
          alvo: 'sessao',
          titulo: 'Abra uma sessão',
          texto:
            'Cada linha é um atendimento, com o horário, a criança e a situação. Vamos abrir um?',
          faca: 'Toque na sessão destacada',
        },
        {
          rota: prof.sessoes,
          alvo: 'registrar-sessao',
          titulo: 'Tudo da sessão em um lugar',
          texto:
            'Tudo da sessão fica reunido aqui: o horário, os objetivos e as observações. Quando o atendimento termina, é só registrar.',
          faca: 'Toque em “Registrar sessão”',
        },
        {
          rota: prof.sessoes,
          alvo: 'como-foi',
          titulo: 'Conte como foi',
          texto:
            'São três perguntas curtas. Na primeira, nem precisa escrever: é só dizer como foi.',
          faca: 'Escolha uma das opções',
        },
        {
          rota: prof.sessoes,
          alvo: 'registro',
          titulo: 'O resto é igual',
          texto:
            'Depois vêm os objetivos trabalhados e, se você quiser, uma anotação. Em poucos toques, a sessão está guardada.',
        },
      ],
    },
    {
      id: 'prof-metas',
      titulo: 'Acompanhar uma meta',
      resumo: 'Atualizar o avanço e ver o resultado.',
      abertura: 'E para onde tudo isso caminha? Para as metas de cada criança.',
      passos: [
        {
          rota: prof.metas,
          alvo: 'meta',
          titulo: 'Uma meta por cartão',
          texto:
            'Cada cartão é uma meta. A barra mostra o quanto a criança já alcançou, e ao lado ficam o prazo e a situação.',
        },
        {
          rota: prof.metas,
          alvo: 'avancar-meta',
          titulo: 'Registre um avanço',
          texto: 'A criança evoluiu? Some mais 10% e veja a barra andar.',
          faca: 'Toque em “+10%”',
        },
        {
          rota: prof.progresso,
          alvo: 'grafico-evolucao',
          titulo: 'O avanço vira gráfico',
          texto:
            'Com o tempo, os avanços desenham este gráfico. Passe o mouse ou o dedo sobre ele para ler cada mês.',
        },
      ],
    },
    {
      id: 'prof-anotacoes',
      titulo: 'Escrever uma anotação',
      resumo: 'Privada ou compartilhada: você decide quem lê.',
      abertura:
        'Nem tudo cabe em um número. Para o resto, existem as anotações.',
      passos: [
        {
          rota: prof.anotacoes,
          alvo: 'nova-anotacao',
          titulo: 'Comece uma anotação',
          texto:
            'Use este espaço para guardar o que você observou, dentro ou fora da sessão.',
          faca: 'Toque em “Nova anotação”',
        },
        {
          rota: prof.anotacoes,
          alvo: 'quem-ve',
          titulo: 'Confira quem vai ler',
          texto:
            'Antes de salvar, confira quem vai ler. A anotação privada é só para você. A compartilhada chega à família e aos profissionais da criança.',
        },
      ],
    },
    {
      id: 'prof-interpretar',
      titulo: 'Entender um gráfico',
      resumo: 'O Capi explica os números em frases curtas.',
      abertura: 'Gráficos podem assustar um pouco. Eu ajudo a ler.',
      passos: [
        {
          rota: prof.progresso,
          alvo: 'interpretar',
          titulo: 'Peça uma explicação',
          texto:
            'Está vendo este botão? Ele transforma os números em frases simples.',
          faca: 'Toque em “O que isso significa?”',
        },
        {
          rota: prof.progresso,
          alvo: 'leitura',
          titulo: 'A frase acende no gráfico',
          texto:
            'Cada frase acende, no gráfico, a parte de que está falando. E você pode trocar de pergunta, para ver o que pede atenção, por exemplo.',
        },
      ],
    },
    {
      id: 'prof-avisos',
      titulo: 'Avisos e configurações',
      resumo: 'Saber das novidades e deixar tudo do seu jeito.',
      abertura: 'E como você fica sabendo das novidades? Pelos avisos.',
      soNaSimulacao: true,
      passos: [
        {
          rota: prof.notificacoes,
          alvo: 'avisos-da-equipe',
          titulo: 'As novidades da equipe',
          texto:
            'Quando alguém da equipe compartilha uma anotação, o aviso chega aqui. Toque nele para ler.',
        },
        {
          rota: prof.configuracoes,
          alvo: 'escolher-avisos',
          titulo: 'Do seu jeito',
          texto:
            'Nas configurações, você cuida do seu perfil e da senha, e escolhe quais avisos quer receber.',
        },
      ],
    },
    {
      id: 'prof-missao',
      titulo: 'Enviar a missão da semana',
      resumo: 'Levar uma meta para a rotina de casa.',
      abertura:
        'Última parada! O cuidado continua depois da sessão, e é aqui que ele chega em casa.',
      passos: [
        {
          rota: prof.missoes,
          alvo: 'missao-ativa',
          titulo: 'O que aconteceu em casa',
          texto:
            'Cada círculo é um dia da semana. A família conta se a criança conseguiu, se teve ajuda ou se não deu.',
        },
        {
          rota: prof.missoes,
          alvo: 'nova-missao',
          titulo: 'Crie a próxima',
          texto:
            'Para a próxima semana, prefira uma atividade curta, ligada a uma meta. Ela cabe melhor na rotina da família.',
          faca: 'Toque em “Nova missão”',
        },
        {
          rota: prof.missoes,
          alvo: 'modelos-missao',
          titulo: 'Comece de um modelo',
          texto:
            'Comece de um modelo pronto e mude o que quiser. A família recebe os passos para fazer em casa.',
        },
      ],
    },
  ],
  responsavel: [
    {
      id: 'resp-inicio',
      titulo: 'Conhecer o seu painel',
      resumo: 'As novidades da criança em uma olhada.',
      abertura:
        'Vamos lá! A primeira parada é o seu painel, com as novidades da criança.',
      passos: [
        {
          rota: resp.dashboard,
          alvo: 'minha-crianca',
          titulo: 'Tudo começa pela criança',
          texto:
            'Tudo começa por aqui. Este cartão leva para a página da criança, com o progresso, as sessões e a equipe.',
        },
        {
          rota: resp.dashboard,
          alvo: 'proxima-sessao',
          titulo: 'O próximo compromisso',
          texto:
            'Aqui fica o próximo compromisso, com o dia, o horário e quem vai atender. Assim ninguém precisa decorar.',
        },
        {
          rota: resp.dashboard,
          alvo: 'progresso',
          titulo: 'Cada passo conta',
          texto:
            'Cada marca preenchida é um passo que a criança alcançou. Três de quatro quer dizer que falta só um.',
        },
        {
          rota: resp.dashboard,
          alvo: 'menu',
          titulo: 'O menu está sempre aqui',
          texto:
            'Este é o menu. No celular, ele fica embaixo, perto do polegar. Em “Mais” estão as outras opções.',
        },
      ],
    },
    {
      id: 'resp-crianca',
      titulo: 'Conhecer a página da criança',
      resumo: 'O progresso, as sessões e a equipe.',
      abertura: 'Agora, a página da criança. Tudo sobre ela fica reunido aqui.',
      soNaSimulacao: true,
      passos: [
        {
          rota: resp.crianca,
          alvo: 'perfil-da-crianca',
          titulo: 'Uma página por criança',
          texto:
            'Este é o Lucas, uma criança fictícia. Aqui ficam os dados dele, e você pode atualizar quando precisar.',
        },
        {
          rota: resp.crianca,
          alvo: 'equipe-da-crianca',
          titulo: 'Quem cuida junto com você',
          texto:
            'Estes são os profissionais que acompanham a criança. É você quem decide quem entra e quem sai.',
        },
      ],
    },
    {
      id: 'resp-anotacoes',
      titulo: 'Ler uma anotação',
      resumo: 'O que os profissionais contaram para você.',
      abertura: 'Agora, vamos ver o que a equipe tem contado para você.',
      passos: [
        {
          rota: resp.anotacoes,
          alvo: 'anotacao',
          titulo: 'Abra uma anotação',
          texto:
            'Aqui chegam os recados e as observações que a equipe compartilha com você.',
          faca: 'Toque na anotação destacada',
        },
        {
          rota: resp.anotacoes,
          alvo: 'ouvir',
          titulo: 'Prefere ouvir?',
          texto:
            'Se as mãos estiverem ocupadas, toque em “Ouvir”, e eu leio a anotação para você.',
        },
      ],
    },
    {
      id: 'resp-vincular',
      titulo: 'Vincular uma criança',
      resumo: 'Usar o código que o profissional entregou.',
      abertura:
        'E como a criança aparece aqui? É só digitar um código. Veja como é simples.',
      passos: [
        {
          rota: resp.vincular,
          alvo: 'codigo',
          titulo: 'Digite o código',
          texto:
            'O profissional entrega um código como este. Se ele estiver certo, a criança aparece na hora.',
        },
        {
          rota: resp.vincular,
          titulo: 'Confira e autorize',
          texto:
            'Depois é só conferir o nome da criança e autorizar. Somente quem tem o código consegue pedir o vínculo.',
        },
      ],
    },
    {
      id: 'resp-avisos',
      titulo: 'Entender os avisos',
      resumo: 'Saber o que é novo, sem susto.',
      abertura:
        'Vamos falar dos avisos. Eles existem para ajudar, não para dar pressa.',
      passos: [
        {
          rota: resp.notificacoes,
          alvo: 'aviso',
          titulo: 'O ponto azul é novidade',
          texto:
            'O ponto azul mostra o que você ainda não leu. Ao tocar no aviso, a anotação abre e o ponto some.',
        },
        {
          rota: resp.notificacoes,
          alvo: 'marcar-lidas',
          titulo: 'Deixe tudo em dia',
          texto: 'Já viu tudo? Um toque marca todos como lidos.',
          faca: 'Toque em “Marcar todas como lidas”',
        },
      ],
    },
    {
      id: 'resp-missao',
      titulo: 'Responder a missão da semana',
      resumo: 'Contar como foi em casa, com um toque.',
      abertura: 'Esta é a minha parte preferida: a missão da semana.',
      passos: [
        {
          rota: resp.missao,
          alvo: 'passos-missao',
          titulo: 'Uma atividade curta',
          texto:
            'A equipe envia uma atividade curta, com passos simples, para um momento que já existe no dia.',
        },
        {
          rota: resp.missao,
          alvo: 'responder-missao',
          titulo: 'Conte como foi',
          texto:
            'Depois, conte como foi. Não existe resposta errada: “Hoje não deu” também ajuda a equipe.',
          faca: 'Escolha uma das três opções',
        },
      ],
    },
    {
      id: 'resp-passaporte',
      titulo: 'Montar o passaporte',
      resumo: 'Apresentar a criança para a escola.',
      abertura:
        'Última parada! O passaporte apresenta a criança para quem vai cuidar dela.',
      passos: [
        {
          rota: resp.passaporte,
          alvo: 'montar-passaporte',
          titulo: 'Quem cuida precisa saber',
          texto:
            'Escreva o que acalma, o que incomoda e como ajudar. Com a chave de cada parte, você decide o que aparece no link.',
        },
        {
          rota: resp.passaporte,
          alvo: 'enviar-passaporte',
          titulo: 'Envie com prazo',
          texto:
            'Na hora de enviar, escolha o prazo. O link termina sozinho, e você pode encerrar antes.',
          faca: 'Toque em “Criar link para enviar”',
        },
      ],
    },
  ],
}

/** Explicação curta de cada tela, mostrada em "O que é esta tela?". */
export const explicacoes: Record<
  string,
  { titulo: string; texto: string; licao?: string }
> = {
  [prof.dashboard]: {
    titulo: 'Seu painel',
    texto:
      'O resumo do dia: próximas sessões, anotações da equipe e situação das metas.',
    licao: 'prof-inicio',
  },
  [prof.criancas]: {
    titulo: 'Crianças',
    texto:
      'Todas as crianças que você acompanha. Toque em uma para ver o perfil completo.',
  },
  [prof.crianca]: {
    titulo: 'Perfil da criança',
    texto: 'Dados, equipe, sessões e últimas atividades de uma criança.',
  },
  [prof.metas]: {
    titulo: 'Metas',
    texto:
      'O que está sendo trabalhado com a criança e quanto já foi alcançado.',
    licao: 'prof-metas',
  },
  [prof.progresso]: {
    titulo: 'Progresso',
    texto:
      'Gráficos da evolução ao longo dos meses. Toque neles para ler os valores.',
    licao: 'prof-metas',
  },
  [prof.missoes]: {
    titulo: 'Missões em casa',
    texto:
      'A atividade que a família faz nesta semana e como ela foi em cada dia.',
    licao: 'prof-missao',
  },
  [prof.sessoes]: {
    titulo: 'Sessões',
    texto: 'Sua agenda. Abra uma sessão para registrar, reagendar ou cancelar.',
    licao: 'prof-sessao',
  },
  [prof.anotacoes]: {
    titulo: 'Anotações',
    texto: 'Suas observações e as da equipe. Cada uma mostra quem pode ler.',
    licao: 'prof-anotacoes',
  },
  [prof.notificacoes]: {
    titulo: 'Notificações',
    texto: 'O que a equipe compartilhou ou mudou desde a sua última visita.',
  },
  [prof.configuracoes]: {
    titulo: 'Configurações',
    texto:
      'Seu perfil, a segurança da conta e os avisos que você quer receber.',
  },
  [resp.dashboard]: {
    titulo: 'Seu painel',
    texto:
      'A criança, a próxima sessão e as novidades que a equipe compartilhou.',
    licao: 'resp-inicio',
  },
  [resp.criancas]: {
    titulo: 'Minhas crianças',
    texto:
      'As crianças ligadas à sua conta. Toque em uma para acompanhar de perto.',
  },
  [resp.crianca]: {
    titulo: 'Detalhes da criança',
    texto: 'Progresso, sessões e os profissionais que cuidam da criança.',
  },
  [resp.missao]: {
    titulo: 'Missão da semana',
    texto:
      'Uma atividade curta para fazer em casa. Conte como foi com um toque.',
    licao: 'resp-missao',
  },
  [resp.passaporte]: {
    titulo: 'Passaporte',
    texto: 'O que outra pessoa precisa saber para cuidar bem da criança.',
    licao: 'resp-passaporte',
  },
  [resp.vincular]: {
    titulo: 'Vincular criança',
    texto: 'Liga uma criança à sua conta com o código dado pelo profissional.',
    licao: 'resp-vincular',
  },
  [resp.anotacoes]: {
    titulo: 'Anotações compartilhadas',
    texto:
      'O que os profissionais escreveram para a família. Dá para ler ou ouvir.',
    licao: 'resp-anotacoes',
  },
  [resp.notificacoes]: {
    titulo: 'Notificações',
    texto: 'Avisos de anotações novas, alteradas ou removidas.',
    licao: 'resp-avisos',
  },
}
