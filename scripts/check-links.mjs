import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fail, pass } from './lib/lint-report.mjs';

const distDir = new URL('../dist', import.meta.url).pathname;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files.sort();
}

let files;
try {
  files = await walk(distDir);
} catch {
  fail('外链提示', ['找不到 dist/，请先运行 npm run build']);
}

const problems = [];
let total = 0;

for (const file of files) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)) {
    const anchor = match[0];
    const openTag = anchor.slice(0, anchor.indexOf('>') + 1);
    if (!/\btarget\s*=\s*["']_blank["']/i.test(openTag)) continue;
    total += 1;

    const hasAriaLabel = /aria-label\s*=\s*["'][^"']*新窗口[^"']*["']/i.test(openTag);
    const hasSrOnly = /class\s*=\s*["'][^"']*\bsr-only\b[^"']*["'][\s\S]*?新窗口/.test(anchor);
    if (hasAriaLabel || hasSrOnly) continue;

    const href = (openTag.match(/href\s*=\s*["']([^"']*)["']/) || [])[1] || '(无 href)';
    problems.push(`${relative(process.cwd(), file)}: ${href}`);
  }
}

if (problems.length) {
  fail('外链提示', problems);
}

pass('外链提示', [`${files.length} 个页面，${total} 个新窗口链接均含提示`]);
