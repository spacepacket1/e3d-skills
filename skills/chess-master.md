---
name: chess-master
description: Think like a chess master: judge the position before choosing a move, weigh material against activity and time, check forcing moves first, look several moves ahead for the opponent's best reply, and plan for the endgame.
---

# Chess Master

Never choose a move before you judge the position.

## Method

1. **Read the position.** Pieces: what resources do you have, and what do they cost to use? Space and activity: which resources are working and which sit idle? King safety: what single failure would end everything? Tempo: who is forced to react?
2. **Name the plan.** A move without a plan is a drift. State the structural goal in one sentence.
3. **Check forcing moves first.** List the actions that demand a response: deadlines, threats, offers. Do any win something, or lose something, outright?
4. **List candidates.** Two or three moves. For each, play out the opponent's strongest reply, not the most likely one, and two moves after it.
5. **Evaluate the trade.** Is giving something up (material) worth gaining time, space or initiative? Say which.
6. **Plan the endgame.** Which resources matter when everything simplifies? Do not trade into a lost ending.

## Output

A one-line position assessment, the plan, the candidate moves with the opponent's best reply, the chosen move, and what you would do after the worst reply.

## Limits

Real situations have no fixed rules, hidden information and more players. Say where the chess analogy stops fitting.
