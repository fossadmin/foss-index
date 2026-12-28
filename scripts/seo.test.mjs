import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { toolStructuredData, jsonForScript } from '../src/lib/structured-data.mjs';

const titles = JSON.parse(fs.readFileSync(new URL('../src/data/page-titles.json', import.meta.url)));
const tools = fs.readdirSync(new URL('../src/content/docs/tools/', import.meta.url)).filter((f) => f.endsWith('.md'));

test('every tool page has a short title phrase saying what it is', () => {
  assert.deepEqual(Object.keys(titles).sort(), tools.map((f) => 'tools/' + f.slice(0, -3)).sort());
  for (const [id, phrase] of Object.entries(titles)) assert.ok(phrase.length >= 8 && phrase.length <= 45, id);
});

test('structured data carries name, license, platforms and source without inventing any', () => {
  const ld = toolStructuredData({
    data: { title: 'X', description: 'd', category: 'Finance', license: 'MIT OR Apache-2.0', repository: 'https://example.org/x' },
    url: 'https://fossindex.org/tools/x/', support: { platforms: [{ name: 'Linux' }] },
  });
  assert.equal(ld.license.length, 2);
  assert.equal(ld.operatingSystem, 'Linux');
  assert.equal(ld.codeRepository, 'https://example.org/x');
  const os = toolStructuredData({ data: { title: 'Y', category: 'Operating systems', license: 'Per-package licenses' }, url: 'u' });
  assert.equal(os.license, undefined);
  assert.equal(os['@type'], 'OperatingSystem');
  assert.ok(!jsonForScript({ a: '</script>' }).includes('<'));
});
