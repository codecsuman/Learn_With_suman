import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { execFileSync } from 'node:child_process';

function releaseInfo() {
  let commit = process.env.VERCEL_GIT_COMMIT_SHA || process.env.RENDER_GIT_COMMIT;
  if (!commit) {
    try { commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(); }
    catch { commit = 'unknown'; }
  }
  return { commit: /^[a-f0-9]{40}$/i.test(commit) ? commit : 'unknown', builtAt: new Date().toISOString() };
}

const release = releaseInfo();

export default defineConfig({
  plugins: [react(), {
    name: 'release-info',
    transformIndexHtml() {
      return [{ tag: 'meta', attrs: { name: 'lws-build', content: release.commit }, injectTo: 'head' }];
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'build-info.json', source: JSON.stringify(release) });
    },
  }],
  server: {
    // Loopback only, matching the API binding.
    host: '127.0.0.1',
    port: 5173,
    // Fail loudly instead of silently moving to another port.
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
});
