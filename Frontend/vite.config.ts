import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

/** Troca a entrada do app pela da prévia, que adiciona a barra de revisão. */
const entradaDaPrevia: Plugin = {
  name: 'entrada-da-previa',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace('/src/main.tsx', '/src/previa/main.tsx'),
  },
}

export default defineConfig(({ mode }) => {
  const previa = mode === 'previa'
  return {
    // A prévia é publicada em um subcaminho, por isso usa endereços relativos.
    base: previa ? './' : '/',
    plugins: [react(), tailwindcss(), previa && entradaDaPrevia],
    resolve: {
      alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: previa
      ? {
          outDir: 'dist-previa',
          // Poucos arquivos, para publicar a prévia inteira de uma vez.
          assetsInlineLimit: Number.MAX_SAFE_INTEGER,
          rolldownOptions: { output: { codeSplitting: false } },
        }
      : {},
    test: {
      environment: 'jsdom',
      setupFiles: './src/app/testes/preparo.ts',
    },
  }
})
