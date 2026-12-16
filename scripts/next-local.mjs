import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Some managed Windows devices block Next's native SWC .node binary. Use the
// installed official WASM fallback locally; Vercel/Linux continues using SWC.
if (process.platform === 'win32' && !process.env.NEXT_USE_NATIVE_SWC) {
  process.env.NEXT_TEST_WASM_DIR = path.join(projectRoot, 'node_modules', '@next', 'swc-wasm-nodejs');
}

const child = spawn(process.execPath, [path.join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next'), ...process.argv.slice(2)], {
  cwd: projectRoot,
  env: process.env,
  stdio: 'inherit',
});

child.on('exit', (code, signal) => process.exitCode = code ?? (signal ? 1 : 0));
