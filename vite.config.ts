import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { profiles } from './src/profiles'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      // Static hosts can serve the three entry points without a catch-all rewrite.
      name: 'portfolio-pages',
      enforce: 'post',
      generateBundle(_, bundle) {
        const page = bundle['index.html']
        if (page?.type !== 'asset') this.error('Missing portfolio entry page')
        this.emitFile({ type: 'asset', fileName: 'clean/index.html', source: page.source })
        for (const [path, profile] of Object.entries(profiles)) {
          const description = profile.about.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
          const source = String(page.source)
            .replace(/<title>.*?<\/title>/, '<title>Sebastian Gremm · ' + profile.role + '</title>')
            .replace(/<meta name="description" content="[^"]*"/, '<meta name="description" content="' + description + '"')
          this.emitFile({ type: 'asset', fileName: path + '/index.html', source })
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
