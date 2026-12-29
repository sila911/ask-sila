import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// React 19 removed `.defaultProps` support on function/forwardRef components,
// which breaks `iconsax-react@0.0.8` (every icon falls back to undefined color/size).
const ICONSAX_PROPS_RE =
  /var\s+variant\s*=\s*(_ref\d*)\.variant,\s*color\s*=\s*\1\.color,\s*size\s*=\s*\1\.size,/g

function patchIconsaxCode(code) {
  return code.replace(
    ICONSAX_PROPS_RE,
    'var variant = $1.variant === undefined ? "Linear" : $1.variant, color = $1.color === undefined ? "currentColor" : $1.color, size = $1.size === undefined ? "24" : $1.size,'
  )
}

function iconsaxReact19Compat() {
  return {
    name: 'iconsax-react-19-compat',
    enforce: 'pre',
    transform(code, id) {
      if (/[\\/]iconsax-react[\\/]dist[\\/]esm[\\/].*\.js$/.test(id) && code.includes('.defaultProps')) {
        return { code: patchIconsaxCode(code), map: null }
      }
    },
  }
}

export default defineConfig({
  plugins: [iconsaxReact19Compat(), react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    esbuildOptions: {
      plugins: [
        {
          name: 'iconsax-react-19-compat-esbuild',
          setup(build) {
            build.onLoad({ filter: /[\\/]iconsax-react[\\/]dist[\\/]esm[\\/].*\.js$/ }, async (args) => {
              const contents = await fs.promises.readFile(args.path, 'utf8')
              return {
                contents: contents.includes('.defaultProps') ? patchIconsaxCode(contents) : contents,
                loader: 'js',
              }
            })
          },
        },
      ],
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    port: 3000,
  },
})
