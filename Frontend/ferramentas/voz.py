"""Grava as falas do Capi que ainda não existem em src/assets/falas.

Voz: mistura de pf_dora (português do Brasil) com af_heart, do modelo aberto Kokoro 82M (Apache 2.0).
Roda na máquina de quem desenvolve; o site recebe só o áudio pronto.

    pip install onnxruntime soundfile misaki phonemizer-fork espeakng-loader numpy   (e o ffmpeg)
    baixe e extraia kokoro-multi-lang-v1_0.tar.bz2, das versões "tts-models" do projeto sherpa-onnx
    LISTA_DE_FALAS=/tmp/falas.json npx vitest run src/app/testes/falas.test.ts
    python ferramentas/voz.py /tmp/falas.json caminho/kokoro-multi-lang-v1_0 [--tudo]
"""

import json
import re
import subprocess
import sys
from pathlib import Path

import espeakng_loader
import numpy as np
import onnxruntime as ort
from phonemizer.backend.espeak.wrapper import EspeakWrapper

EspeakWrapper.set_library(espeakng_loader.get_library_path())
EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
from misaki.espeak import EspeakG2P  # noqa: E402

TAXA = 24000
DORA, HEART = 42, 3
PASTA = Path(__file__).resolve().parent.parent / "src/assets/falas"


def falado(frase: str) -> str:
    """Escreve por extenso o que a leitura automática erraria."""
    trocas = [
        (r"ConectaTEA", "Conecta Téa"),
        (r"\bDra\.", "Doutora"),
        (r"\bDr\.", "Doutor"),
        (r"\s*\(\+(\d+) ([^)]*)\)", r", contra \1 \2"),
        (r"\+(\d)", r"mais \1"),
        (r"\b2 (metas|marcas|crianças|semanas)", r"duas \1"),
        (r"\b1 (meta|marca|criança|semana)\b", r"uma \1"),
        (r"[“”\"]", ""),
    ]
    for de, para in trocas:
        frase = re.sub(de, para, frase)
    return frase


class Voz:
    def __init__(self, modelo: Path):
        linhas = (modelo / "tokens.txt").read_text(encoding="utf8").splitlines()
        self.vocabulario = {s: int(n) for s, n in (linha.rsplit(" ", 1) for linha in linhas)}
        vozes = np.fromfile(modelo / "voices.bin", dtype=np.float32).reshape(-1, 510, 1, 256)
        self.estilo = 0.7 * vozes[DORA] + 0.3 * vozes[HEART]
        self.sessao = ort.InferenceSession(str(modelo / "model.onnx"))
        self.fonemas = EspeakG2P(language="pt-br")

    def __call__(self, frase: str) -> np.ndarray:
        saida = self.fonemas(falado(frase))
        fonemas = saida[0] if isinstance(saida, tuple) else saida
        ids = [self.vocabulario[c] for c in fonemas if c in self.vocabulario]
        som = self.sessao.run(
            None,
            {
                "tokens": np.array([[0, *ids, 0]], dtype=np.int64),
                "style": self.estilo[min(len(ids), 509)],
                "speed": np.array([0.92], dtype=np.float32),
            },
        )[0]
        som = np.asarray(som).squeeze()
        # Tira o silêncio das pontas e deixa uma pausa igual entre as frases.
        alto = np.flatnonzero(np.abs(som) > 0.01)
        som = som[max(0, alto[0] - 700) : alto[-1] + 1800]
        return np.concatenate([som, np.zeros(int(0.22 * TAXA), dtype=som.dtype)])


def intensidade(mp3: bytes) -> str:
    """Força da voz a cada 50 ms, de 0 a 9, para a boca do Capi acompanhar."""
    comando = f"ffmpeg -v error -f mp3 -i - -f f32le -ar {TAXA} -ac 1 -"
    bruto = subprocess.run(comando.split(), input=mp3, capture_output=True, check=True).stdout
    som = np.frombuffer(bruto, dtype="<f4")
    quadros = round(len(mp3) / 5000 * 20)
    janela = TAXA // 20
    som = np.pad(som, (0, max(0, quadros * janela - len(som))))[: quadros * janela]
    forca = np.sqrt((som.reshape(quadros, janela) ** 2).mean(axis=1))
    return "".join(str(int(min(9, n * 34))) for n in forca)


def em_mp3(som: np.ndarray) -> bytes:
    # Sem cabeçalhos nem reservatório de bits, os trechos podem ser unidos em qualquer ordem.
    comando = f"ffmpeg -v error -f f32le -ar {TAXA} -ac 1 -i - -af loudnorm=I=-18:TP=-2,aresample={TAXA}"
    opcoes = "-b:a 40k -reservoir 0 -write_xing 0 -id3v2_version 0 -map_metadata -1 -f mp3 -"
    return subprocess.run(
        [*comando.split(), *opcoes.split()], input=som.astype("<f4").tobytes(), capture_output=True, check=True
    ).stdout


def main() -> None:
    frases = json.loads(Path(sys.argv[1]).read_text(encoding="utf8"))
    arquivo, lista = PASTA / "capi.mp3", PASTA / "indice.json"
    antigas, tudo = json.loads(lista.read_text(encoding="utf8")), arquivo.read_bytes()
    if "--tudo" in sys.argv:
        antigas = {}
    voz = Voz(Path(sys.argv[2]))
    indice, partes, posicao = {}, [], 0
    for frase in frases:
        if frase in antigas:
            inicio, tamanho = antigas[frase][:2]
            trecho = tudo[inicio : inicio + tamanho]
        else:
            trecho = em_mp3(voz(frase))
        indice[frase] = [posicao, len(trecho), intensidade(trecho)]
        partes.append(trecho)
        posicao += len(trecho)
    arquivo.write_bytes(b"".join(partes))
    lista.write_text(json.dumps(indice, ensure_ascii=False, separators=(",", ":")).replace("],", "],\n") + "\n", encoding="utf8")
    print(f"{len(frases)} frases, {posicao / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
