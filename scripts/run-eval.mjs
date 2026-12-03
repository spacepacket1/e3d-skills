#!/usr/bin/env node
// Runs the common question set through every skill (and a no-skill baseline) using the Claude Code CLI.
// Usage: node scripts/run-eval.mjs [--all-questions] [--model sonnet] [--out evals/results] [--concurrency 6]
// Requires `claude` on PATH. Not part of `npm test`: it calls a model.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { ROOT, discover } from './lib.mjs';

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const model = arg('--model', 'sonnet');
const out = join(ROOT, arg('--out', 'evals/results'));
const conc = Number(arg('--concurrency', '6'));
const all = process.argv.includes('--all-questions');
const qs = JSON.parse(readFileSync(join(ROOT, 'evals/questions.json'), 'utf8')).questions;
const picked = all ? qs : qs.filter((q, i, a) => a.findIndex((x) => x.domain === q.domain) === i);
const skills = discover().filter((s) => s.fm);
const cwd = join(tmpdir(), 'e3d-skills-eval'); mkdirSync(cwd, { recursive: true });

const jobs = [];
for (const q of picked) {
  jobs.push({ q, skill: null });
  for (const s of skills) jobs.push({ q, skill: s });
}

function run(prompt) {
  return new Promise((res) => {
    const p = spawn('claude', ['-p', prompt, '--model', model, '--tools', ''], { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    let o = ''; p.stdout.on('data', (d) => (o += d)); p.on('close', (c) => res(c === 0 ? o.trim() : null));
  });
}

let done = 0;
async function worker() {
  while (jobs.length) {
    const { q, skill } = jobs.shift();
    const dir = join(out, q.id); mkdirSync(dir, { recursive: true });
    const file = join(dir, `${skill ? skill.fm.name : '_baseline'}.md`);
    if (!existsSync(file)) {
      const prompt = skill
        ? `Apply the following skill to the question. Follow its method and output format, and keep the answer under 350 words.\n\n<skill>\n${skill.text}\n</skill>\n\nQuestion: ${q.text}`
        : `Answer the question. Keep the answer under 350 words.\n\nQuestion: ${q.text}`;
      const a = await run(prompt);
      if (a) writeFileSync(file, a + '\n'); else console.error(`failed: ${q.id}/${skill ? skill.fm.name : 'baseline'}`);
    }
    if (++done % 10 === 0) console.error(`${done} done`);
  }
}
const total = jobs.length;
await Promise.all(Array.from({ length: conc }, worker));
console.error(`finished ${done}/${total}`);
