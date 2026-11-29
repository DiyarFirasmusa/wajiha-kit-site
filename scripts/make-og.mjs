// Builds the share image (SITE.ogImage: public/og.png, 1200x630 PNG) from design/og/og.html with the Chrome that
// is already on this machine. The foundation's head (seo()) uses one share image for every page and language.
//   npm run og
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((path) => path && existsSync(path));
if (!CHROME) {
  throw new Error('Chrome was not found. Set CHROME to the browser path.');
}

const page = pathToFileURL(resolve('design/og/og.html')).href;
const dir = join(tmpdir(), 'kit-og');
mkdirSync(dir, { recursive: true });
const shot = join(dir, 'shot.png');
execFileSync(
  CHROME,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=4000',
    `--screenshot=${shot}`,
    `${page}#en`,
  ],
  { timeout: 60000 },
);
copyFileSync(shot, resolve('public', 'og.png'));
rmSync(dir, { recursive: true, force: true });
console.log('public/og.png');
