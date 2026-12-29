import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: normalizeBasePath(process.env.VITE_BASE_PATH),
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
  },
});

function normalizeBasePath(basePath: string | undefined): string {
  const trimmedPath = basePath?.replace(/^\/+|\/+$/g, "");
  return trimmedPath ? `/${trimmedPath}/` : "/";
}