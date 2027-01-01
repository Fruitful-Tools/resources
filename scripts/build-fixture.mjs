import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const builds = [
  { output: './.local/fixtures/dist', gaId: '' },
  { output: './.local/fixtures/ga-dist', gaId: 'G-TESTFIXTURE1' },
];

for (const build of builds) {
  rmSync(build.output, { recursive: true, force: true });
  const result = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
    stdio: 'inherit',
    env: {
      ...process.env,
      NEXT_PUBLIC_GA_ID: build.gaId,
      RESOURCES_DIR: './tests/fixtures/resources',
      ASTRO_PUBLIC_DIR: './tests/fixtures/public',
      ASTRO_OUT_DIR: build.output,
    },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
