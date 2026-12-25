#!/usr/bin/env node
/**
 * Checks Markdown links in README.md: internal anchors, local files and
 * external HTTP(S) destinations. Run by the CI links job and locally with:
 *   node scripts/check-links.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = process.argv.slice(2);
if (files.length === 0) files.push('README.md');

// These sites answer automated fetches with a Cloudflare/bot 403 even when the
// page exists. Their package/repo state is verified by the other links here and
// by the accompanying tests and publish commands.
const knownBotBlocks = new Set(['platform.deepseek.com', 'www.npmjs.com']);
const allowedBotStatuses = new Set([403, 429]);

function githubSlug(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function headingsSlug(text) {
  return new Set(
    [...text.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)].map((match) =>
      githubSlug(match[1]),
    ),
  );
}

function extractTargets(text) {
  const targets = new Set();
  const searchable = text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '');
  for (const match of searchable.matchAll(/\]\(([^)\s]+)(?:\s+["'][^)]*["'])?\)/g)) {
    targets.add(match[1].replace(/^<|>$/g, ''));
  }
  for (const match of searchable.matchAll(/\bsrc="([^"]+)"/g)) targets.add(match[1]);
  for (const match of searchable.matchAll(/https?:\/\/[^\s)<>"']+/g)) {
    targets.add(match[0].replace(/[.,;:]+$/, ''));
  }
  return [...targets];
}

const errors = [];
const skipped = [];
const checked = new Map();
let count = 0;

for (const relativeFile of files) {
  const filePath = path.resolve(root, relativeFile);
  const text = fs.readFileSync(filePath, 'utf8');
  const anchors = headingsSlug(text);
  for (const target of extractTargets(text)) {
    if (target.startsWith('#')) {
      if (target === '#') continue;
      const slug = decodeURIComponent(target.slice(1)).toLowerCase();
      if (!anchors.has(slug)) errors.push(`${relativeFile}: missing anchor ${target}`);
      continue;
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue;

    const withoutFragment = target.split('#')[0];
    const withoutQuery = withoutFragment.split('?')[0];
    if (!withoutQuery) continue;
    const resolved = path.resolve(path.dirname(filePath), decodeURIComponent(withoutQuery));
    count += 1;
    if (!resolved.startsWith(root) || !fs.existsSync(resolved)) {
      errors.push(`${relativeFile}: missing local target ${target}`);
    }
  }
}

const urls = new Set();
for (const relativeFile of files) {
  const text = fs.readFileSync(path.resolve(root, relativeFile), 'utf8');
  for (const target of extractTargets(text)) {
    if (/^https?:\/\//i.test(target)) urls.add(target);
  }
}

async function checkUrl(url) {
  if (checked.has(url)) return checked.get(url);
  const host = new URL(url).hostname;
  const attempt = (async () => {
    try {
      const response = await fetch(url, {
        redirect: 'follow',
        headers: {
          'user-agent': 'dsh-deepseek-api-balance-link-check/1.0 (+https://github.com/Generatorss/dsh-deepseek-api-balance)',
          accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
        },
        signal: AbortSignal.timeout(20000),
      });
      if (response.status >= 200 && response.status < 400) return null;
      if (knownBotBlocks.has(host) && allowedBotStatuses.has(response.status)) {
        skipped.push(`HTTP ${response.status} (bot protection) ${url}`);
        return null;
      }
      return `HTTP ${response.status} ${url}`;
    } catch (error) {
      return `fetch failed ${url}: ${error && error.message}`;
    }
  })();
  checked.set(url, attempt);
  return attempt;
}

const pending = [...urls];
const workers = Array.from({ length: Math.min(6, pending.length) }, async () => {
  while (pending.length > 0) {
    const url = pending.pop();
    const problem = await checkUrl(url);
    if (problem) errors.push(problem);
  }
});
await Promise.all(workers);
count += urls.size;

for (const skippedMessage of skipped) console.log(`SKIP ${skippedMessage}`);
console.log(`Checked ${count} targets in ${files.join(', ')}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`ERROR ${error}`);
  process.exit(1);
}
console.log('All links and anchors are OK.');
