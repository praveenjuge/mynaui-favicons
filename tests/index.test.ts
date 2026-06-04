import path from 'path';
import { tmpdir } from 'os';
import { promises as fs } from 'fs';

import { afterEach, expect, test } from 'vitest';

import { generateFavicons } from '../src/index';

let testDir: string | undefined;

afterEach(async () => {
  if (testDir) {
    await fs.rm(testDir, { recursive: true, force: true });
  }
});

test('generates favicon assets from an SVG', async () => {
  testDir = await fs.mkdtemp(path.join(tmpdir(), 'mynaui-favicons-'));
  const sourcePath = path.resolve('tests/favicon.svg');
  const faviconPath = path.join(testDir, 'favicon.svg');

  await fs.copyFile(sourcePath, faviconPath);
  await generateFavicons(faviconPath, 20, 'APP NAME');

  await expect(fs.stat(path.join(testDir, 'favicon.ico'))).resolves.toBeDefined();
  await expect(fs.stat(path.join(testDir, 'apple-touch-icon.png'))).resolves.toBeDefined();
  await expect(fs.stat(path.join(testDir, 'icon-192.png'))).resolves.toBeDefined();
  await expect(fs.stat(path.join(testDir, 'icon-512.png'))).resolves.toBeDefined();
  await expect(fs.stat(path.join(testDir, 'favicon-optimized.svg'))).resolves.toBeDefined();
  await expect(fs.stat(path.join(testDir, 'manifest.webmanifest'))).resolves.toBeDefined();
});
