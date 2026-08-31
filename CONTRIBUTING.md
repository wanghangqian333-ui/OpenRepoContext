# Contributing

OpenRepoContext keeps the first-run experience small: one HTML file, no build step, no server, and no account.

## Run the project

Open `index.html` in a current Chrome, Edge, Firefox, or Safari browser. Folder selection works best in Chromium-based browsers.

For a local HTTP server:

```bash
npx serve .
```

Run the browser smoke test:

```bash
npm install
npm test
```

## Before opening a pull request

1. Load the built-in demo.
2. Select a local repository and confirm that generated directories and binary files stay out of the file list.
3. Test the 20K and 50K budget settings.
4. Export Markdown, XML, and plain text.
5. Confirm that the page makes no network requests.

Keep changes focused. Describe the user problem and include a screenshot for interface changes.

