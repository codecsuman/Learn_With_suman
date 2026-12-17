/**
 * PM2 process file for the native (non-Docker) production path.
 * Usage: pm2 start ecosystem.config.cjs && pm2 save
 *
 * One instance on purpose: the login rate limiter is in-memory, so multiple
 * processes would not share its counters.
 */
module.exports = {
  apps: [
    {
      name: 'learn-with-suman-api',
      cwd: './server',
      script: 'src/index.js',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_memory_restart: '512M',
      out_file: './logs/api.out.log',
      error_file: './logs/api.err.log',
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
