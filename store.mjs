import { randomUUID } from 'node:crypto';
import { open, readFile, rename, rm, writeFile } from 'node:fs/promises';

export async function loadNotes(file) {
  let raw;
  try {
    raw = await readFile(file, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    try {
      await writeFile(file, '[]\n', { flag: 'wx' });
      return [];
    } catch (createError) {
      if (createError.code !== 'EEXIST') throw createError;
      raw = await readFile(file, 'utf8');
    }
  }
  const notes = JSON.parse(raw);
  if (!Array.isArray(notes) || !notes.every(note =>
    note && typeof note.id === 'string' && typeof note.text === 'string'
  )) throw new Error('Invalid notes.json format.');
  return notes;
}

async function saveNotes(file, notes) {
  const temporary = file + '.' + randomUUID() + '.tmp';
  try {
    await writeFile(temporary, JSON.stringify(notes, null, 2) + '\n', { flag: 'wx' });
    await rename(temporary, file);
  } finally {
    await rm(temporary, { force: true });
  }
}

export async function updateNotes(file, change) {
  const lockFile = file + '.lock';
  let lock;
  try {
    lock = await open(lockFile, 'wx');
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('Notes are locked. Try again after the other command finishes.');
    throw error;
  }
  try {
    const { notes, message } = change(await loadNotes(file));
    await saveNotes(file, notes);
    return message;
  } finally {
    await lock.close();
    await rm(lockFile, { force: true });
  }
}
