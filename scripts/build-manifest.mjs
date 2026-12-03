#!/usr/bin/env node
// Generates skills.json from the SKILL.md files. Run `node scripts/build-manifest.mjs`.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, CATEGORIES, REPO, ORIGINALS, discover, words, sha256 } from './lib.mjs';

const version = process.argv[2] || JSON.parse((await import('node:fs')).readFileSync(join(ROOT, 'package.json'), 'utf8')).version;
const skills = discover().filter((s) => !s.error && !s.missing).map((s) => ({
  name: s.fm.name,
  category: s.category,
  description: s.fm.description,
  path: s.path,
  url: `https://github.com/${REPO}/blob/main/${s.path}`,
  raw_url: `https://raw.githubusercontent.com/${REPO}/main/${s.path}`,
  words: words(s.body),
  original: ORIGINALS.includes(s.fm.name),
  sha256: sha256(s.text),
}));
skills.sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.name.localeCompare(b.name));
const manifest = {
  $schema: 'https://github.com/' + REPO + '#skills-json',
  name: 'e3d-skills',
  version,
  description: 'Give your AI new ways to think. A curated, open-source library of lightweight AI reasoning, creativity and problem-solving skills.',
  homepage: `https://github.com/${REPO}`,
  license: 'MIT',
  format: 'agent-skills/SKILL.md',
  categories: CATEGORIES.map((id) => ({ id, count: skills.filter((s) => s.category === id).length })),
  skills,
};
writeFileSync(join(ROOT, 'skills.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`skills.json: ${skills.length} skills`);
