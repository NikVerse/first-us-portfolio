const { spawn } = require('child_process');

// Start Next.js dev server with HMR optimizations
const nextDev = spawn('npx', ['next', 'dev', '--turbo'], {
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    FAST_REFRESH: 'true',
    NEXT_TELEMETRY_DISABLED: '1',
    NODE_ENV: 'development',
    WATCHPACK_POLLING: 'true'
  }
});

nextDev.on('close', (code) => {
  console.log(`Next.js dev server exited with code ${code}`);
});

process.on('SIGINT', () => {
  nextDev.kill('SIGINT');
  process.exit(0);
});
