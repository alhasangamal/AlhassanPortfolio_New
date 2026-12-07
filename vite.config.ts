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

/** Social previews need absolute URLs: use VITE_SITE_URL, or Vercel's production domain at build time. */
function absoluteSocial(): Plugin {
  return {
    name: 'absolute-social',
    transformIndexHtml(html) {
      const raw = process.env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
      if (!raw) return html;
      const site = raw.replace(/\/$/, '');
      return html
        .replace(/content="\/(og\.jpg)"/g, `content="${site}/$1"`)
        .replace('<meta property="og:type"', `<meta property="og:url" content="${site}/" />\n    <link rel="canonical" href="${site}/" />\n    <meta property="og:type"`);
    },
  };
}

export default defineConfig(({ mode }) => {
  // Make server-only secrets from .env (e.g. ANTHROPIC_API_KEY) visible to the dev API.
  const env = loadEnv(mode, process.cwd(), '');
  for (const [k, v] of Object.entries(env)) if (!(k in process.env)) process.env[k] = v;

  return {
    plugins: [react(), devApi(), absoluteSocial()],
    optimizeDeps: { exclude: ['lucide-react'] },
    build: {
      rollupOptions: {
        output: { manualChunks: { 'vendor-react': ['react', 'react-dom'] } },
      },
    },
  };
});
