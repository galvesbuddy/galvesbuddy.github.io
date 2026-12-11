import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub provides owner/repository during Actions builds. User sites live at /;
// project sites live at /repository/. Override for a custom domain if needed.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const repositoryBase = repository && !repository.toLowerCase().endsWith('.github.io')
  ? `/${repository}/`
  : '/';

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || repositoryBase,
});
