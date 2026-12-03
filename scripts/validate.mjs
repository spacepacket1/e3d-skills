#!/usr/bin/env node
// Validates the whole repository. Exit code 1 on any error. No dependencies.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { ROOT, CATEGORIES, CATEGORY_MAP, ORIGINALS, discover, words, sha256 } from './lib.mjs';

const errors = [], warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

// nameMax and bodyBytes follow E3D Pilot's hosted-skill limits (name 40, body 8192 bytes), so every skill can be imported there.
const LIMITS = { newMin: 75, newMax: 250, hardMax: 400, originalHardMax: 600, descMax: 1024, nameMax: 40, bodyBytes: 8192 };
const skills = discover();

// Structure: exactly six categories, five skills each, 30 total, one folder per skill.
const mapped = Object.values(CATEGORY_MAP).flat();
if (JSON.stringify(Object.keys(CATEGORY_MAP)) !== JSON.stringify(CATEGORIES)) err(`CATEGORY_MAP must have exactly the categories ${CATEGORIES.join(', ')}`);
for (const c of CATEGORIES) {
  const n = (CATEGORY_MAP[c] || []).length;
  if (n !== 5) err(`category ${c} has ${n} skills, expected 5`);
}
for (const s of skills) if (!s.error && !s.category) err(`${s.path}: not listed in CATEGORY_MAP (scripts/lib.mjs)`);
for (const n of mapped) if (!skills.some((s) => s.dir === n)) err(`CATEGORY_MAP lists "${n}" but skills/${n}/SKILL.md does not exist`);
if (skills.length !== 30) err(`expected 30 skills, found ${skills.length}`);

const seen = new Map();
for (const s of skills) {
  if (s.missing) { err(`${s.path}: file missing`); continue; }
  if (s.error) { err(`${s.path}: ${s.error}`); continue; }
  const { name, description, ...rest } = s.fm;
  if (!name) { err(`${s.path}: missing name`); continue; }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > LIMITS.nameMax) err(`${s.path}: invalid name "${name}" (lowercase letters, digits, single hyphens, max 40)`);
  if (name !== s.dir) err(`${s.path}: name "${name}" does not match directory "${s.dir}"`);
  if (seen.has(name)) err(`duplicate skill name "${name}" (${seen.get(name)} and ${s.path})`);
  seen.set(name, s.path);
  if (!description) err(`${s.path}: missing description`);
  else {
    if (description.length > LIMITS.descMax) err(`${s.path}: description over ${LIMITS.descMax} chars`);
    if (description.length < 40) warn(`${s.path}: description is very short`);
  }
  for (const k of Object.keys(rest)) if (!['license', 'compatibility', 'metadata', 'allowed-tools'].includes(k)) err(`${s.path}: unknown frontmatter field "${k}"`);
  const w = words(s.body);
  s.words = w;
  const original = ORIGINALS.includes(name);
  if (w === 0) err(`${s.path}: empty body`);
  else if (w > (original ? LIMITS.originalHardMax : LIMITS.hardMax)) err(`${s.path}: ${w} words is excessive`);
  else if (!original && (w < LIMITS.newMin || w > LIMITS.newMax)) warn(`${s.path}: ${w} words, outside target ${LIMITS.newMin}-${LIMITS.newMax}`);
  if (Buffer.byteLength(s.body) > LIMITS.bodyBytes) err(`${s.path}: body is over ${LIMITS.bodyBytes} bytes`);
  if (/\b(TODO|TBD|FIXME|lorem ipsum|placeholder)\b/i.test(s.text)) err(`${s.path}: contains placeholder text`);
  if (!original && !/limits?\b/i.test(s.body)) err(`${s.path}: no limitations section`);
  if (!original && !/output/i.test(s.body)) err(`${s.path}: no expected output defined`);
}

// Originals must stay byte-identical to the supplied files (recorded in skills.json).
// Manifest consistency.
let manifest;
try { manifest = JSON.parse(readFileSync(join(ROOT, 'skills.json'), 'utf8')); } catch (e) { err(`skills.json unreadable: ${e.message}`); }
if (manifest) {
  const byName = new Map(manifest.skills.map((m) => [m.name, m]));
  if (manifest.skills.length !== skills.length) err(`skills.json lists ${manifest.skills.length} skills, repo has ${skills.length}`);
  for (const s of skills.filter((x) => x.fm)) {
    const m = byName.get(s.fm.name);
    if (!m) { err(`skills.json is missing "${s.fm.name}"`); continue; }
    if (m.path !== s.path) err(`skills.json path for ${m.name} is ${m.path}, expected ${s.path}`);
    if (m.category !== s.category) err(`skills.json category for ${m.name} wrong`);
    if (m.description !== s.fm.description) err(`skills.json description for ${m.name} is stale (run npm run build)`);
    if (m.sha256 !== sha256(s.text)) err(`skills.json sha256 for ${m.name} is stale (run npm run build)`);
    if (m.original !== ORIGINALS.includes(m.name)) err(`skills.json original flag wrong for ${m.name}`);
  }
  for (const m of manifest.skills) if (!existsSync(join(ROOT, m.path))) err(`skills.json points at missing file ${m.path}`);
}

// README must link every skill individually.
const readme = existsSync(join(ROOT, 'README.md')) ? readFileSync(join(ROOT, 'README.md'), 'utf8') : '';
if (!readme) err('README.md missing');
for (const f of ['LICENSE', 'CONTRIBUTING.md', 'SECURITY.md']) if (!existsSync(join(ROOT, f))) err(`${f} missing`);
for (const s of skills.filter((x) => x.fm)) if (!readme.includes(`](skills/${s.dir}/SKILL.md)`)) err(`README does not link ${s.path}`);

// Broken relative links in all Markdown files.
function mdFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === '.git' || e.name === 'node_modules') return [];
    const p = join(dir, e.name);
    return e.isDirectory() ? mdFiles(p) : e.name.endsWith('.md') ? [p] : [];
  });
}
for (const f of mdFiles(ROOT)) {
  const text = readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '');
  for (const m of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    const target = resolve(dirname(f), href.split('#')[0]);
    if (!existsSync(target)) err(`${relative(ROOT, f)}: broken link ${href}`);
  }
}

for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
const total = skills.filter((s) => s.words).reduce((a, s) => a + s.words, 0);
console.log(`\n${skills.length} skills, ${total} body words, ${warnings.length} warnings, ${errors.length} errors`);
process.exit(errors.length ? 1 : 0);
