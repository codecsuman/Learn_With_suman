/**
 * PM2 process file for the native (non-Docker) production path.
 * Usage: pm2 start ecosystem.config.cjs && pm2 save
 *
 * One instance on purpose: the login rate limiter is in-memory, so multiple
 * processes would not share its counters.
 */
const path = require('node:path');
const fs = require('node:fs');

const logDirectory = path.join(__dirname, 'artifacts', 'logs', 'runtime');
fs.mkdirSync(logDirectory, { recursive: true });

module.exports = {
  apps: [
    {
      name: 'learn-with-suman-api',
      cwd: path.join(__dirname, 'server'),
      script: 'src/index.js',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_memory_restart: '512M',
      out_file: path.join(logDirectory, 'api.out.log'),
      error_file: path.join(logDirectory, 'api.err.log'),
      merge_logs: true,
      env: {
        NODE_ENV: 'production',
        HOST: '127.0.0.1',
        PORT: 5000,
        TRUST_PROXY: '1',
      },
    },
  ],
};
