// Shared helpers: discover skills and parse the small YAML subset used in SKILL.md frontmatter.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const CATEGORIES = ['creative', 'scientific', 'critical', 'strategic', 'engineering', 'philosophical'];
export const REPO = 'spacepacket1/e3d-skills';
export const ORIGINALS = ['artist', 'riemann', 'astronaut'];

export function parseSkill(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { error: 'missing or malformed YAML frontmatter' };
  const fm = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z][\w-]*):\s*(.*)$/);
    if (!kv) return { error: `unsupported frontmatter line: ${line}` };
    fm[kv[1]] = kv[2].trim();
  }
  return { fm, body: m[2] };
}

export const words = (s) => (s.trim().match(/\S+/g) || []).length;
export const sha256 = (s) => createHash('sha256').update(s).digest('hex');

export function discover() {
  const out = [];
  for (const cat of readdirSync(join(ROOT, 'skills')).sort()) {
    const cdir = join(ROOT, 'skills', cat);
    if (!statSync(cdir).isDirectory()) continue;
    for (const dir of readdirSync(cdir).sort()) {
      const file = join(cdir, dir, 'SKILL.md');
      let text;
      try { text = readFileSync(file, 'utf8'); } catch { out.push({ category: cat, dir, path: relative(ROOT, file), missing: true }); continue; }
      out.push({ category: cat, dir, path: relative(ROOT, file), text, ...parseSkill(text) });
    }
  }
  return out;
}
