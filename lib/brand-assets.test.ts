import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(__dirname, '..');

describe('brand assets', () => {
  it.each(['app/opengraph-image.png', 'app/twitter-image.png'])(
    'keeps %s at the social preview ratio',
    (relativePath) => {
      const { width, height } = readPngDimensions(relativePath);

      expect({ width, height }).toEqual({ width: 1200, height: 630 });
    },
  );

  it('keeps the browser and Apple icons available', () => {
    const favicon = readFileSync(resolve(root, 'app/favicon.ico'));
    const appleIcon = readPngDimensions('app/apple-icon.png');

    expect(Array.from(favicon.subarray(0, 4))).toEqual([0, 0, 1, 0]);
    expect(appleIcon).toEqual({ width: 180, height: 180 });
  });
});

function readPngDimensions(relativePath: string) {
  const bytes = readFileSync(resolve(root, relativePath));

  expect(Array.from(bytes.subarray(0, 8))).toEqual([
    137, 80, 78, 71, 13, 10, 26, 10,
  ]);

  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}
