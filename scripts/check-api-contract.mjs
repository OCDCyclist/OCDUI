import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const apiBaseUrl =
  process.env.OCD_API_BASE_URL ??
  'https://ocdcyclistapi-52ase.ondigitalocean.app';
const contractUrl = new URL('/openapi.json', `${apiBaseUrl}/`);
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const committedTypesPath = path.join(projectRoot, 'src/api/openapi.d.ts');
const temporaryDirectory = await mkdtemp(path.join(tmpdir(), 'ocdui-api-contract-'));

try {
  const response = await fetch(contractUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${contractUrl}: ${response.status} ${response.statusText}`);
  }

  const specificationPath = path.join(temporaryDirectory, 'openapi.json');
  const generatedTypesPath = path.join(temporaryDirectory, 'openapi.d.ts');
  await writeFile(specificationPath, await response.text());

  const result = spawnSync(
    process.execPath,
    ['node_modules/openapi-typescript/bin/cli.js', specificationPath, '-o', generatedTypesPath],
    { cwd: projectRoot, encoding: 'utf8' },
  );
  if (result.status !== 0) {
    process.stderr.write(result.stdout);
    process.stderr.write(result.stderr);
    throw new Error('Failed to generate types from the deployed OpenAPI contract.');
  }

  const [committedTypes, generatedTypes] = await Promise.all([
    readFile(committedTypesPath, 'utf8'),
    readFile(generatedTypesPath, 'utf8'),
  ]);
  if (committedTypes !== generatedTypes) {
    throw new Error(
      'src/api/openapi.d.ts does not match the deployed API contract. Regenerate and commit the API types.',
    );
  }

  console.log(`API contract types match ${contractUrl}.`);
} finally {
  await rm(temporaryDirectory, { recursive: true, force: true });
}
