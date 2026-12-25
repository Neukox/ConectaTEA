import { codigoNoTexto } from '../../domain/convite'

/** Uma leitura a cada tanto basta, e poupa a bateria. */
const INTERVALO = 180
/** Imagens maiores demoram mais e não ajudam. */
const LADO_MAXIMO = 720

const CAMERA: MediaStreamConstraints = {
  video: { facingMode: 'environment' },
  audio: false,
}

/**
 * Liga a câmera no `video` e entrega o primeiro convite que aparecer. Devolve como desligar.
 * O leitor só é baixado aqui, porque a maioria das pessoas digita o código.
 */
export async function lerQr(
  video: HTMLVideoElement,
  aoLer: (codigo: string) => void,
  cancelado: () => boolean,
): Promise<() => void> {
  const [{ default: decodificar }, camera] = await Promise.all([
    import('jsqr'),
    navigator.mediaDevices.getUserMedia(CAMERA),
  ])
  const desligar = () => camera.getTracks().forEach((faixa) => faixa.stop())
  if (cancelado()) {
    desligar()
    return desligar
  }
  video.srcObject = camera
  try {
    await video.play()
  } catch (erro) {
    desligar()
    throw erro
  }

  const quadro = document.createElement('canvas')
  const pincel = quadro.getContext('2d', { willReadFrequently: true })!
  const relogio = setInterval(() => {
    const escala = Math.min(
      1,
      LADO_MAXIMO / Math.max(video.videoWidth, video.videoHeight),
    )
    quadro.width = Math.round(video.videoWidth * escala)
    quadro.height = Math.round(video.videoHeight * escala)
    if (!quadro.width || !quadro.height) return
    pincel.drawImage(video, 0, 0, quadro.width, quadro.height)
    const { data, width, height } = pincel.getImageData(
      0,
      0,
      quadro.width,
      quadro.height,
    )
    const codigo = codigoNoTexto(decodificar(data, width, height)?.data ?? '')
    if (codigo) aoLer(codigo)
  }, INTERVALO)
  return () => {
    clearInterval(relogio)
    desligar()
  }
}
