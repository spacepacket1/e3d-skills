# Demo: one question, several skills

The question: "I'm thinking about starting a subscription service that delivers a weekly box of locally grown vegetables to offices. Is this a good business to start?"

Each skill was given the question separately with its skill file text (Claude Sonnet, no tools, answer under 350 words). Nothing was edited.

Full answers, all 30 plus a no-skill baseline: [evals/results/ent-1](../../evals/results/ent-1)

Reproduce:

    node scripts/run-eval.mjs --concurrency 6
    node scripts/analyze-eval.mjs

Highlights are in the README section "Same question, different lenses". The measured spread across all five evaluation questions is in [evals/ANALYSIS.md](../../evals/ANALYSIS.md).
