import { resolve } from 'node:path';
import colors from 'picocolors';
import { help, runCommand } from './commands.mjs';

try {
  console.log(colors.green(await runCommand(resolve('notes.json'), process.argv.slice(2))));
} catch (error) {
  console.error(colors.red(error.message));
  if (error.message !== help) console.error(help);
  process.exitCode = 1;
}
