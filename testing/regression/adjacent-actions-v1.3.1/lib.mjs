import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const suiteRoot = path.dirname(fileURLToPath(import.meta.url));
export const repoRoot = path.resolve(suiteRoot, '../../..');
export const suite = JSON.parse(fs.readFileSync(path.join(suiteRoot, 'suite.json'), 'utf8'));

export function isBehaviorPath(relativePath) {
  return suite.behaviorPathPrefixes.some((prefix) => relativePath.startsWith(prefix));
}

export function behaviorFiles(root = repoRoot) {
  const output = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard'],
    { cwd: root, encoding: 'utf8' },
  );
  return [...new Set(output.split('\n').filter(Boolean).filter(isBehaviorPath))]
    .filter((relativePath) => fs.existsSync(path.join(root, relativePath)))
    .sort();
}

export function behaviorDigest(root = repoRoot) {
  const digest = crypto.createHash('sha256');
  const files = behaviorFiles(root);
  for (const relativePath of files) {
    const fileHash = crypto
      .createHash('sha256')
      .update(fs.readFileSync(path.join(root, relativePath)))
      .digest('hex');
    digest.update(relativePath);
    digest.update('\0');
    digest.update(fileHash);
    digest.update('\n');
  }
  return { digest: digest.digest('hex'), files };
}

// Machine-local absolute paths were scrubbed from committed evidence (see ci/check-no-local-paths.mjs).
// Placeholder convention: <repo> (a repo checkout/worktree root), <workspace> (the author's agent
// workspace), <home> (any other home directory). The frozen-baseline gate treats a change as a
// scrub-only change when both sides are identical after this normalization.
export function normalizeLocalPaths(text) {
  return text
    .replace(/file:\/\/\/Users\/[\w.-]+\/clawd\/\.?worktrees\/[^/"\s`)]+/g, 'file://<repo>')
    .replace(/\/Users\/[\w.-]+\/clawd\/\.?worktrees\/[^/"\s`)]+/g, '<repo>')
    .replace(/file:\/\/\/Users\/[\w.-]+\/clawd/g, 'file://<workspace>')
    .replace(/\/Users\/[\w.-]+\/clawd/g, '<workspace>')
    .replace(/file:\/\/\/Users\/[\w.-]+/g, 'file://<home>')
    .replace(/\/Users\/[\w.-]+/g, '<home>')
    .replace(/file:\/\/\/home\/user\/agentic-design-system/g, 'file://<repo>')
    .replace(/\/home\/user\/agentic-design-system/g, '<repo>');
}
