import { readFile } from 'node:fs/promises';
import { relative } from 'node:path';

const cssUrl = new URL('../src/styles/global.css', import.meta.url);
const css = await readFile(cssUrl, 'utf8');

const THRESHOLD = 4.5;
const themes = [
  { name: '浅色', selector: ':root' },
  { name: '深色', selector: ":root[data-theme='dark']" },
];
const foregrounds = ['--ink', '--ink-soft', '--ink-faint'];
const backgrounds = ['--bg', '--card'];

function extractBlock(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\}`));
  if (!match) throw new Error(`找不到样式块：${selector}`);
  const tokens = {};
  for (const m of match[1].matchAll(/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*;/g)) {
    tokens[m[1]] = m[2];
  }
  return tokens;
}

function parseHex(hex) {
  let value = hex.slice(1);
  if (value.length === 3 || value.length === 4) {
    value = value
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (value.length !== 6 && value.length !== 8) {
    throw new Error(`无法解析颜色：${hex}`);
  }
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, background) {
  const l1 = luminance(foreground);
  const l2 = luminance(background);
  const [light, dark] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (light + 0.05) / (dark + 0.05);
}

const failures = [];
const results = [];

for (const theme of themes) {
  const tokens = extractBlock(theme.selector);
  for (const fg of foregrounds) {
    if (!tokens[fg]) {
      failures.push(`${theme.name}缺少令牌 ${fg}`);
      continue;
    }
    for (const bg of backgrounds) {
      if (!tokens[bg]) {
        failures.push(`${theme.name}缺少令牌 ${bg}`);
        continue;
      }
      const ratio = contrast(parseHex(tokens[fg]), parseHex(tokens[bg]));
      const line = `${theme.name} ${fg} on ${bg}: ${ratio.toFixed(2)}:1`;
      results.push(line);
      if (ratio < THRESHOLD) {
        failures.push(`${line}（低于 ${THRESHOLD}:1）`);
      }
    }
  }
}

if (failures.length) {
  console.error(`对比度校验失败，共 ${failures.length} 个问题：`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(
  `对比度校验通过（${relative(process.cwd(), cssUrl.pathname)}，${results.length} 组，≥${THRESHOLD}:1）：`
);
for (const result of results) console.log(`  - ${result}`);
