import { readdir, readFile } from 'node:fs/promises';
import { join, relative, extname, sep } from 'node:path';

const contentDir = new URL('../src/content/blog', import.meta.url).pathname;
const errors = [];

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (['.md', '.mdx'].includes(extname(entry.name))) {
      files.push(full);
    }
  }
  return files.sort();
}

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;
  const data = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    let value = line.slice(colon + 1).trim();
    if (
      (value.startsWith("'") && value.endsWith("'")) ||
      (value.startsWith('"') && value.endsWith('"'))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return data;
}

function isBlank(value) {
  return value === undefined || value === null || String(value).trim() === '';
}

function parseDate(value) {
  if (isBlank(value)) return null;
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
}

function report(file, message) {
  errors.push(`${relative(process.cwd(), file)}: ${message}`);
}

const files = await walk(contentDir);
const seenIds = new Map();
const now = Date.now();

for (const file of files) {
  const source = await readFile(file, 'utf8');
  const id = relative(contentDir, file).slice(0, -extname(file).length).split(sep).join('/');

  if (seenIds.has(id)) {
    report(file, `重复的文章 id "${id}"（另一篇：${seenIds.get(id)}）`);
  } else {
    seenIds.set(id, file);
  }

  const data = parseFrontmatter(source);
  if (!data) {
    report(file, '缺少 frontmatter（需要以 --- 包裹的元信息）');
    continue;
  }

  if (isBlank(data.title)) {
    report(file, 'title 不能为空');
  }

  if (isBlank(data.description)) {
    report(file, 'description 不能为空');
  }

  if (isBlank(data.pubDate)) {
    report(file, 'pubDate 不能为空');
  } else {
    const pubDate = parseDate(data.pubDate);
    if (!pubDate) {
      report(file, `pubDate 不是合法日期："${data.pubDate}"`);
    } else if (pubDate.getTime() > now) {
      report(file, `pubDate 在未来：${data.pubDate}`);
    }
  }

  if (!isBlank(data.updatedDate)) {
    const updatedDate = parseDate(data.updatedDate);
    if (!updatedDate) {
      report(file, `updatedDate 不是合法日期："${data.updatedDate}"`);
    } else {
      const pubDate = parseDate(data.pubDate);
      if (pubDate && updatedDate.getTime() < pubDate.getTime()) {
        report(file, `updatedDate 早于 pubDate：${data.updatedDate}`);
      }
    }
  }
}

if (errors.length) {
  console.error(`内容校验失败，共 ${errors.length} 个问题：`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`内容校验通过：${files.length} 篇文章。`);
