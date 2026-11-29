// node build.mjs -> jelovnik.html (Artifact) i index.html (samostalan sajt, spreman za hosting)
import fs from 'fs';
const r = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const head = r('src/head.html'), app = r('src/app.js');
new Function(app); // provera sintakse
const body = `${r('src/body.html')}\n<script>${r('src/pen.js')}</script>\n<script>${app}</script>\n`;
fs.writeFileSync(new URL('jelovnik.html', import.meta.url), head + body);
fs.writeFileSync(new URL('index.html', import.meta.url), `<!doctype html>\n<html lang="sr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="robots" content="noindex">\n${head}</head>\n<body>\n${body}</body>\n</html>\n`);
console.log('ok', (head + body).length);
