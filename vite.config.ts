import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import {fileURLToPath} from "node:url";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(),  tailwindcss()],

  // Εδω φτιάχνω το alias!! Είναι πιο πρακτικό ο,τι μπαίνει μέσα στο src να αναφερόμαστε σε αυτό
  // με @ ωστε να μην χρειάζεται να γράφουμε συνέχειαόλο το path του αρχείου
  // συμπληρωνω και στο αρχείο tsconfig.app.json τις απαραίτητες αλλαγές
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    }
  }
})
// σελ 34 από ch2.
