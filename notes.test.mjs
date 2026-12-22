import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { runCommand } from './commands.mjs';

async function testFile(context) {
  const folder = await mkdtemp(join(tmpdir(), 'vcomply-notes-'));
  context.after(() => rm(folder, { recursive: true, force: true }));
  return join(folder, 'notes.json');
}

test('list creates the file, and added notes persist on disk', async context => {
  const file = await testFile(context);
  assert.equal(await runCommand(file, ['list']), 'No notes found.');
  assert.deepEqual(JSON.parse(await readFile(file, 'utf8')), []);
  await runCommand(file, ['add', 'Buy milk']);
  assert.match(await runCommand(file, ['list']), /Buy milk/);
});

test('search ignores case, and delete removes the selected ID', async context => {
  const file = await testFile(context);
  const added = await runCommand(file, ['add', 'Buy milk']);
  await runCommand(file, ['add', 'Study Node.js']);
  assert.match(await runCommand(file, ['search', 'MILK']), /Buy milk/);
  await runCommand(file, ['delete', added.slice('Added '.length)]);
  assert.equal(await runCommand(file, ['search', 'milk']), 'No notes found.');
  assert.match(await runCommand(file, ['list']), /Study Node.js/);
});

test('invalid syntax and unknown IDs are rejected', async context => {
  const file = await testFile(context);
  await assert.rejects(runCommand(file, ['add', ' ']), /Usage:/);
  await assert.rejects(runCommand(file, ['delete', 'nonexistent']), /Unknown note ID/);
});
