import { randomUUID } from 'node:crypto';
import { loadNotes, updateNotes } from './store.mjs';

export const help = 'Usage: npm start -- add "text" | list | delete <id> | search <word>';
const format = notes => notes.map(note => note.id + '  ' + note.text).join('\n') || 'No notes found.';

export async function runCommand(file, [command, value, ...extra]) {
  const argument = value?.trim();
  if (command === 'list' && value === undefined) return format(await loadNotes(file));
  if (!['add', 'delete', 'search'].includes(command) || !argument || extra.length) throw new Error(help);
  if (command === 'search') {
    const notes = await loadNotes(file);
    return format(notes.filter(note => note.text.toLowerCase().includes(argument.toLowerCase())));
  }

  return updateNotes(file, notes => {
    if (command === 'add') {
      const note = { id: randomUUID(), text: argument };
      return { notes: [...notes, note], message: 'Added ' + note.id };
    }
    const remaining = notes.filter(note => note.id !== argument);
    if (remaining.length === notes.length) throw new Error('Unknown note ID: ' + argument);
    return { notes: remaining, message: 'Deleted ' + argument };
  });
}
