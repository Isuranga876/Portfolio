import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// Restart Vite or rebuild after adding photos. Name the preferred cover cover.jpg.
function eventPhotos(folder) {
  const directory = join('public', 'leadership', folder)
  if (!existsSync(directory)) return []
  return readdirSync(directory, { withFileTypes: true })
    .filter(file => file.isFile() && /\.(jpe?g|png|webp|avif|gif)$/i.test(file.name))
    .map(file => file.name)
    .sort((a, b) => Number(/^cover\./i.test(b)) - Number(/^cover\./i.test(a))
      || a.localeCompare(b, 'en', { numeric: true }))
    .map(name => `/leadership/${folder}/${encodeURIComponent(name)}`)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.LEADERSHIP_PHOTOS': JSON.stringify({
      yathra: eventPhotos('yathra-2026'),
      panhinda: eventPhotos('panhinda-andiriya'),
    }),
  },
})
