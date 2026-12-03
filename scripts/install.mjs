#!/usr/bin/env node
// Copies skills into the folder layout Agent Skills tools expect: <target>/<name>/SKILL.md.
// Usage: node scripts/install.mjs <claude|codex|DIR> [skill-name ...]   (no names = all 30)
//   claude -> ~/.claude/skills      codex -> ./.agents/skills (current project)      DIR -> any directory
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { ROOT, discover } from './lib.mjs';

const [target, ...names] = process.argv.slice(2);
if (!target) { console.error('usage: node scripts/install.mjs <claude|codex|DIR> [skill-name ...]'); process.exit(2); }
const dest = target === 'claude' ? join(homedir(), '.claude', 'skills') : target === 'codex' ? resolve('.agents', 'skills') : resolve(target);
const all = discover().filter((s) => s.fm);
const picked = names.length ? names : all.map((s) => s.dir);
const bad = picked.filter((n) => !all.some((s) => s.dir === n));
if (bad.length) { console.error(`unknown skill(s): ${bad.join(', ')}`); process.exit(2); }
for (const n of picked) {
  mkdirSync(join(dest, n), { recursive: true });
  copyFileSync(join(ROOT, 'skills', `${n}.md`), join(dest, n, 'SKILL.md'));
}
console.log(`installed ${picked.length} skill(s) into ${dest}`);
