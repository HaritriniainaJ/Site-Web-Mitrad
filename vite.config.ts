import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,    // Supprime tous les console.log
        drop_debugger: true,   // Supprime les debugger
        passes: 3,             // 3 passes de compression
      },
      mangle: {
        toplevel: true,        // Renomme toutes les variables
        properties: false,     // Ne touche pas aux propriétés (évite les bugs)
      },
      format: {
        comments: false,       // Supprime tous les commentaires
      },
    },
    rollupOptions: {
      output: {
        // Noms de fichiers aléatoires
        chunkFileNames: "assets/[hash].js",
        entryFileNames: "assets/[hash].js",
        assetFileNames: "assets/[hash].[ext]",
        // Découpe le code en petits chunks difficiles à lire
        manualChunks: undefined,
      },
    },
    // Augmente la limite d'avertissement de taille
    chunkSizeWarningLimit: 1000,
    // Pas de source maps en production (important !)
    sourcemap: false,
  },
}));