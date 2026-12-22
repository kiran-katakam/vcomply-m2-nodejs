# Milestone 2 · Node.js and npm

Use Node.js 22 or newer and run `npm ci`.

## Practice Set 1

- `node greet.mjs Ravi` greets a name from the command line.
- `node count.mjs README.md` counts lines and whitespace-separated words. Try a missing file to see the friendly error.
- `node time-server.mjs` serves JSON at http://127.0.0.1:3000/time and returns 404 for any other path.

## Practice Set 2

- `npm start -- list` starts the CLI. `npm run dev -- list` runs it with Node's watch mode.
- `npm run practice:2` prints a green success message in a terminal with color enabled.
- Remove the generated `node_modules` directory, run `npm ci`, and run the commands again. The lockfile pins the installed package.
- `dependencies` are needed at runtime, such as picocolors. `devDependencies` are only needed for development tasks such as linting or compiling. This project uses Node's built-in test runner.

## Notes CLI

```sh
npm start -- add "Buy milk"
npm start -- list
npm start -- search milk
npm start -- delete <id>
npm test
```

Replace `<id>` with the ID shown by add or list. Notes are stored in a local `notes.json`, which the CLI creates on first use. Concurrent changes report that the file is locked. If a process was killed during a change, remove the leftover `notes.json.lock` after confirming that no CLI command is running. Invalid commands print usage and exit with code 1. Command handling lives in `commands.mjs` and file handling in `store.mjs`.
