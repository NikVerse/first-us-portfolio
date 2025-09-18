#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Next.js with optimized HMR...');

// Set environment variables for better HMR
process.env.TURBOPACK = '1';
process.env.FAST_REFRESH = 'true';
process.env.WATCHPACK_POLLING = 'true';
process.env.NEXT_PRIVATE_SKIP_VALIDATION = '1';

console.log('🧹 Starting development server on port 3000...');

// Start Next.js with Turbopack directly
const isWindows = process.platform === 'win32';
const command = isWindows ? 'next.cmd' : 'next';

const nextProcess = spawn(command, ['dev', '--turbo', '--port', '3000'], {
  stdio: 'inherit',
  env: { ...process.env },
  shell: isWindows
});

nextProcess.on('close', (code) => {
  console.log(`Next.js process exited with code ${code}`);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down development server...');
  nextProcess.kill('SIGINT');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down development server...');
  nextProcess.kill('SIGTERM');
  process.exit(0);
});
