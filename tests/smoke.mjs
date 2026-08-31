import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  ({ chromium } = await import('file:///C:/Users/HUAWEI/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
const networkRequests = [];
page.on('request', (request) => {
  if (!request.url().startsWith('file:')) networkRequests.push(request.url());
});

try {
  await page.goto(`file:///${path.join(root, 'index.html').replace(/\\/g, '/')}`);
  await page.getByRole('button', { name: 'Load demo' }).click();

  assert.equal(await page.locator('#repoName').textContent(), 'tiny-tasks-demo');
  assert.equal(await page.locator('#readableStat').textContent(), '7');
  assert.match(await page.locator('#preview').inputValue(), /Repository context: tiny-tasks-demo/);
  assert.match(await page.locator('#preview').inputValue(), /src\/TaskList\.tsx/);

  await page.getByRole('button', { name: 'XML' }).click();
  assert.match(await page.locator('#preview').inputValue(), /^<repository_context>/);

  await page.getByRole('button', { name: 'Plain text' }).click();
  assert.match(await page.locator('#preview').inputValue(), /^REPOSITORY: tiny-tasks-demo/);

  await page.getByRole('button', { name: 'Markdown' }).click();
  await page.locator('#taskInput').fill('Add an empty state without changing the public API');
  assert.match(await page.locator('#preview').inputValue(), /Add an empty state/);

  await page.screenshot({ path: path.join(root, 'assets', 'demo.png'), fullPage: true });

  await page.locator('#folderInput').setInputFiles(root);
  await page.waitForFunction(() => document.querySelector('#repoName')?.textContent === 'OpenRepoContext');
  assert.ok(Number(await page.locator('#readableStat').textContent()) >= 6);
  assert.equal(await page.getByText('assets/demo.png', { exact: true }).count(), 0);
  assert.equal(networkRequests.length, 0);
  console.log('SMOKE_OK');
} finally {
  await browser.close();
}
