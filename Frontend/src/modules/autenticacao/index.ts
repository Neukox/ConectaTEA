export {
  portaDeAcesso,
  useAcesso,
  useLinksPorEmail,
  useSessao,
  useUsuario,
} from './application/useAcesso'
export type { ServicoDeAcesso } from './domain/ServicoDeAcesso'
export type { Usuario } from './domain/usuario'
export { AlterarSenha } from './presentation/componentes/AlterarSenha'
export { EncerrarConta } from './presentation/componentes/EncerrarConta'
export { rotasDeAutenticacao } from './rotas'
