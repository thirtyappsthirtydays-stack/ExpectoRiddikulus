// Copies the game (../index.html, the same file the website serves) into www/ for the iOS app.
// App-only tweaks: no web analytics, and no pinch-zoom.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const src = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
let html = src
  .replace(/\s*<script>window\.va = [^\n]*<\/script>/, '')
  .replace(/\s*<script defer src="\/_vercel\/insights\/script\.js"><\/script>/, '')
  .replace('content="width=device-width, initial-scale=1.0, viewport-fit=cover"',
           'content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"');
if (html.includes('_vercel/insights')) throw new Error('analytics tag still present');
if (!html.includes('user-scalable=no')) throw new Error('viewport tag not updated');
mkdirSync(new URL('../www/', import.meta.url), { recursive: true });
writeFileSync(new URL('../www/index.html', import.meta.url), html);
console.log('www/index.html ready (' + Math.round(html.length / 1024) + ' KB)');
