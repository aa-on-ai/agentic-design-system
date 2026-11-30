#!/usr/bin/env node
// Fails when a tracked text file contains an absolute home-directory path from someone's machine
// (/Users/<name>/..., /home/<name>/..., C:\Users\<name>\..., file:///Users/...). Use a repo-relative
// path or a placeholder such as <repo>, <workspace> or <home> instead.
//
// Usage: node ci/check-no-local-paths.mjs [--all] [file ...]
//   no arguments: scan every file tracked by git (plus untracked, non-ignored files)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Unix-style home paths need a following segment, so prose like "the /home directory" or the
// generic "/Users/" does not match. Windows paths accept either backslash or doubled (JSON-escaped).
const PATTERNS = [
  /\/Users\/[A-Za-z0-9._-]+\//,
  /\/Users\/[A-Za-z0-9._-]+(?![A-Za-z0-9._\/-])/,
  /\/home\/[A-Za-z0-9._-]+\//,
  /[A-Za-z]:\\{1,2}Users\\{1,2}[A-Za-z0-9._-]+/,
];

// Generic placeholders that documentation and tests may use deliberately.
const ALLOWED_NAMES = new Set(['you', 'your-name', 'yourname', 'username', 'user-name', 'name', 'me', '<user>']);

// Rule definitions legitimately contain example paths.
const SKIP_FILES = new Set(['ci/check-no-local-paths.mjs']);

function listFiles() {
  const args = process.argv.slice(2).filter((arg) => arg !== '--all');
  if (args.length) return args;
  const out = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
    cwd: root,
    maxBuffer: 64 * 1024 * 1024,
  }).toString('utf8');
  return out.split('\0').filter(Boolean);
}

function pathName(match) {
  const m = match.match(/(?:Users|home)[\\/]+([A-Za-z0-9._-]+)/);
  return m ? m[1].toLowerCase() : '';
}

const findings = [];
for (const file of listFiles()) {
  const relative = path.relative(root, path.resolve(root, file)).split(path.sep).join('/');
  if (SKIP_FILES.has(relative)) continue;
  let buffer;
  try {
    buffer = readFileSync(path.resolve(root, file));
  } catch {
    continue; // deleted or unreadable
  }
  if (buffer.includes(0)) continue; // binary
  const lines = buffer.toString('utf8').split('\n');
  lines.forEach((line, index) => {
    for (const pattern of PATTERNS) {
      const match = line.match(pattern);
      if (match && !ALLOWED_NAMES.has(pathName(match[0]))) {
        findings.push(`${relative}:${index + 1}: ${match[0]}`);
        break;
      }
    }
  });
}

if (findings.length) {
  console.error('Absolute home-directory paths found in tracked files:\n');
  for (const finding of findings) console.error(`  ${finding}`);
  console.error(
    '\nReplace each with a repo-relative path or a placeholder (<repo>, <workspace>, <home>).',
  );
  process.exit(1);
}
console.log('check-no-local-paths: no absolute home-directory paths in tracked text files');
