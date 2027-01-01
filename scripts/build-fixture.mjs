import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const output = './.local/fixtures/dist';
rmSync(output, { recursive: true, force: true });
const result = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    RESOURCES_DIR: './tests/fixtures/resources',
    ASTRO_OUT_DIR: output,
    ASTRO_PUBLIC_DIR: './tests/fixtures/public',
  },
});
process.exitCode = result.status ?? 1;
