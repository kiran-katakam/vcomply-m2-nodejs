import { readFile } from 'node:fs/promises';

try {
  const file = process.argv[2];
  if (!file) throw new Error('Usage: node count.mjs <file>');
  const text = await readFile(file, 'utf8');
  const lines = text ? text.replace(/(?:\r\n|\n|\r)$/, '').split(/\r\n|\n|\r/).length : 0;
  const words = text.trim() ? text.trim().split(/\s+/u).length : 0;
  console.log('Lines:', lines, '| Words:', words);
} catch (error) {
  console.error(error.code === 'ENOENT' ? 'Could not find that file.' : error.message);
  process.exitCode = 1;
}
