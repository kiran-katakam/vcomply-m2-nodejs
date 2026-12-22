const name = process.argv.slice(2).join(' ').trim();
if (name) console.log('Hello ' + name);
else {
  console.error('Usage: node greet.mjs <name>');
  process.exitCode = 1;
}
