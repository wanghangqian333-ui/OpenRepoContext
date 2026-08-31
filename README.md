<p align="center">
  <img src="assets/cover.svg" alt="OpenRepoContext: turn a local repository into context for coding agents" width="100%">
</p>

# OpenRepoContext

OpenRepoContext turns a local code repository into a focused context bundle for ChatGPT, Claude, Codex, and other coding agents. You choose a folder, set a token budget, review the selected files, and export Markdown, XML, or plain text.

The app runs from one HTML file. It has no backend, account, analytics, build step, or runtime dependency. Your source code remains in browser memory.

## The problem

Coding agents give weak answers when they receive one isolated file. Sending an entire repository creates a different problem: generated folders, media, lockfiles, and unrelated code consume the context window.

OpenRepoContext makes the selection visible. It filters common noise, ranks project instructions and source files, then fits the result to a token budget that you control.

## Try it

Open the **[live demo](https://wanghangqian333-ui.github.io/OpenRepoContext/)** or download [`index.html`](index.html) and open it in a current browser.

The built-in demo works without granting folder access.

![OpenRepoContext interface after loading the demo project](assets/demo.png)

## Features

- Reads local folders in the browser
- Skips `.git`, `node_modules`, build output, binary files, common secret files, lockfiles, and oversized files
- Ranks `AGENTS.md`, README files, manifests, architecture notes, and source entry points
- Fits selected files to 20K, 50K, 100K, or 200K token budgets
- Lets you include or remove individual files
- Estimates tokens without calling an external tokenizer
- Exports Markdown, XML, or plain text
- Adds an optional task instruction and project note to the bundle
- Works as a single, portable HTML file

## Install

### Option 1: use the hosted page

Visit the [live demo](https://wanghangqian333-ui.github.io/OpenRepoContext/). The hosted page still processes files in your browser and does not upload them.

### Option 2: download one file

1. Download [`index.html`](index.html).
2. Open it in Chrome, Edge, Firefox, or Safari.
3. Click **Choose folder**.

Folder selection works best in Chromium-based browsers. The built-in demo and file processing do not need an internet connection.

### Option 3: clone the repository

```bash
git clone https://github.com/wanghangqian333-ui/OpenRepoContext.git
cd OpenRepoContext
```

Open `index.html`, or serve the directory:

```bash
npx serve .
```

## Use

1. Drop a project folder on the page or click **Choose folder**.
2. Pick a token budget.
3. Inspect the selected files. Uncheck files that the agent does not need.
4. Add the task you want the agent to perform.
5. Choose Markdown, XML, or plain text.
6. Copy the bundle or download it.
7. Paste the result into your coding agent.

For example:

```text
Task: Find the cause of the login redirect loop. Preserve the public API.
Budget: 50K
Format: Markdown
```

See [`examples/sample-context.md`](examples/sample-context.md) for a short export.

## Selection rules

OpenRepoContext uses a deterministic score. You can inspect or change the rules in `index.html`.

High-priority files include:

- `AGENTS.md`, README files, and architecture notes
- Package manifests and language configuration
- Application entry points, routes, schemas, and source code

Default exclusions include:

- Generated directories such as `node_modules`, `dist`, `build`, and `.next`
- Images, videos, archives, fonts, databases, and compiled files
- Lockfiles and files larger than 600 KB
- Common secret filenames such as `.env`, `.npmrc`, and private keys

The estimated token count uses character classes instead of a model-specific tokenizer. Treat it as a planning number, not an exact API measurement.

## Privacy and security

OpenRepoContext makes no network request. It reads selected files into the current browser tab and discards them when you close or refresh the page.

Filename filters cannot identify every credential. Review the generated bundle before you paste it into an online service or send it to another person. See [`SECURITY.md`](SECURITY.md) for reporting instructions.

## Browser support

The app targets current desktop browsers. Chrome and Edge provide the best folder-selection and drag-and-drop support. Firefox and Safari can use the file picker, but directory behavior varies by version.

## Contributing

Issues and focused pull requests are welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before changing the interface or selection rules.

## License

[MIT](LICENSE)
