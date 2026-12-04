import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, '../../../.env');

/**
 * Load key=value pairs from the project's .env file without touching stdout.
 */
function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing .env file at ${filePath}`);
  }
  const vars = {};
  const raw = fs.readFileSync(filePath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const normalized = trimmed.startsWith('export ') ? trimmed.slice(7).trim() : trimmed;
    const eqIndex = normalized.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = normalized.slice(0, eqIndex).trim();
    let value = normalized.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    vars[key] = value;
  }
  return vars;
}

try {
  const envVars = readEnvFile(envPath);
  const apiKey = envVars.STITCH_API_KEY || process.env.STITCH_API_KEY;

  if (!apiKey || apiKey === 'YOUR_STITCH_API_KEY') {
    console.error(
      `[stitch-mcp] STITCH_API_KEY is not set in ${envPath}. Paste your Stitch API key into .env first.`
    );
    process.exit(1);
  }

  // Omit the space after ':' so Windows cmd.exe argument parsing does not split the header.
  const child = spawn(
    'npx',
    [
      '-y',
      'mcp-remote',
      'https://stitch.googleapis.com/mcp',
      '--header',
      `X-Goog-Api-Key:${apiKey}`,
    ],
    {
      stdio: 'inherit',
      shell: process.platform === 'win32',
    }
  );

  child.on('error', (err) => {
    console.error('[stitch-mcp] Failed to start mcp-remote:', err.message);
    process.exit(1);
  });

  child.on('exit', (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal);
    } else {
      process.exit(code ?? 0);
    }
  });
} catch (err) {
  console.error('[stitch-mcp]', err.message);
  process.exit(1);
}

