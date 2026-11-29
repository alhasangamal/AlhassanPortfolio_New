import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Serves /api/chat during `npm run dev`, using the same handler Vercel deploys from /api. */
function devApi(): Plugin {
  return {
    name: 'dev-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        const mod = await server.ssrLoadModule('/server/chat.ts');
        await mod.handleChat(req, res);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Make server-only secrets from .env (e.g. ANTHROPIC_API_KEY) visible to the dev API.
  const env = loadEnv(mode, process.cwd(), '');
  for (const [k, v] of Object.entries(env)) if (!(k in process.env)) process.env[k] = v;

  return {
    plugins: [react(), devApi()],
    optimizeDeps: { exclude: ['lucide-react'] },
    build: {
      rollupOptions: {
        output: { manualChunks: { 'vendor-react': ['react', 'react-dom'] } },
      },
    },
  };
});
