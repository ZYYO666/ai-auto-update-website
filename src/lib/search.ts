export interface SearchDoc {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  date: string;
  dateLabel: string;
  minutes: number;
  text: string;
}

/** Lowercase and collapse whitespace so CJK and latin queries behave alike. */
export function normalize(input: string): string {
  return input.toLocaleLowerCase('zh-CN').replace(/\s+/g, ' ').trim();
}

export function tokenize(query: string): string[] {
  return normalize(query).split(' ').filter(Boolean);
}

/** Strip common Markdown syntax down to searchable plain text. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, ' ')
    .replace(/^>\s?/gm, ' ')
    .replace(/[*_~]{1,3}/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Substring search tuned for CJK: every whitespace-separated token must match
 * somewhere, with title / tag / description hits ranked above body hits.
 */
export function searchDocs<T extends SearchDoc>(docs: T[], query: string): T[] {
  const tokens = tokenize(query);
  if (tokens.length === 0) return docs;

  const scored: { doc: T; score: number }[] = [];

  for (const doc of docs) {
    const title = normalize(doc.title);
    const description = normalize(doc.description);
    const tags = normalize(doc.tags.join(' '));
    const text = normalize(doc.text);

    let score = 0;
    let matchedAll = true;

    for (const token of tokens) {
      let tokenScore = 0;
      if (title.includes(token)) tokenScore += 6;
      if (tags.includes(token)) tokenScore += 3;
      if (description.includes(token)) tokenScore += 2;
      if (text.includes(token)) tokenScore += 1;
      if (tokenScore === 0) {
        matchedAll = false;
        break;
      }
      score += tokenScore;
    }

    if (matchedAll) scored.push({ doc, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || b.doc.date.localeCompare(a.doc.date))
    .map(({ doc }) => doc);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

/** Escape text and wrap token matches in <mark>, merging overlapping ranges. */
export function highlight(value: string, query: string): string {
  const tokens = tokenize(query).sort((a, b) => b.length - a.length);
  if (tokens.length === 0) return escapeHtml(value);

  const lower = value.toLocaleLowerCase('zh-CN');
  const ranges: [number, number][] = [];

  for (const token of tokens) {
    let from = 0;
    while (from <= lower.length) {
      const at = lower.indexOf(token, from);
      if (at === -1) break;
      ranges.push([at, at + token.length]);
      from = at + token.length;
    }
  }

  if (ranges.length === 0) return escapeHtml(value);

  ranges.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (last && range[0] <= last[1]) {
      last[1] = Math.max(last[1], range[1]);
    } else {
      merged.push([range[0], range[1]]);
    }
  }

  let html = '';
  let cursor = 0;
  for (const [start, end] of merged) {
    html += escapeHtml(value.slice(cursor, start));
    html += `<mark>${escapeHtml(value.slice(start, end))}</mark>`;
    cursor = end;
  }
  html += escapeHtml(value.slice(cursor));
  return html;
}
