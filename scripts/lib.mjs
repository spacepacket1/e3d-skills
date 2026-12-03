// Shared helpers: discover skills and parse the small YAML subset used in SKILL.md frontmatter.
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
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

// Category membership lives here (not in the SKILL.md files, so the originals stay byte-identical).
export const CATEGORY_MAP = {
  "creative": [
    "artist",
    "futurist",
    "inventor",
    "science-fiction-writer",
    "storyteller"
  ],
  "scientific": [
    "astronaut",
    "entropy",
    "evolutionary-biologist",
    "quantum-physicist",
    "riemann"
  ],
  "critical": [
    "contrarian",
    "detective",
    "devils-advocate",
    "first-principles",
    "skeptic"
  ],
  "strategic": [
    "asymmetric-thinker",
    "chess-master",
    "economist",
    "entrepreneur",
    "game-theorist"
  ],
  "engineering": [
    "architect",
    "hacker",
    "minimalist",
    "reverse-engineer",
    "systems-thinker"
  ],
  "philosophical": [
    "anthropologist",
    "child",
    "historian",
    "socratic-thinker",
    "stoic"
  ]
};
export const categoryOf = (name) => Object.keys(CATEGORY_MAP).find((c) => CATEGORY_MAP[c].includes(name));

export function discover() {
  const out = [];
  for (const file of readdirSync(join(ROOT, 'skills')).sort()) {
    if (!file.endsWith('.md')) { out.push({ dir: file, path: `skills/${file}`, error: 'unexpected non-.md entry in skills/' }); continue; }
    const dir = file.slice(0, -3);
    const path = `skills/${file}`;
    const text = readFileSync(join(ROOT, path), 'utf8');
    out.push({ category: categoryOf(dir), dir, path, text, ...parseSkill(text) });
  }
  return out;
}
