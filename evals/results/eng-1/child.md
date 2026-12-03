## Plain restatement
Our house got built one room at a time for five years. Now when we fix a light in the kitchen, the bathroom tap stops working. Should we knock the house down and build a new one?

## The chain of whys
- **Why does a change break something unrelated?** Because parts that look separate secretly depend on each other.
- **Why are they secretly connected?** Nobody drew the connections. Things got added wherever there was room, and shortcuts piled up.
- **Why didn't anyone notice?** There probably aren't enough tests to shout "you broke it!" the moment something breaks.

The answers run out here. Do we know where the tangles are? Would a rewrite avoid them? A new app built the same way, by the same habits, with no tests, would tangle again.

## What is it for?
- **The rewrite:** it's meant to give us a clean start. But the old app also holds five years of lessons, such as odd rules and bug fixes that customers need. A rewrite throws those away, and nobody has them written down.
- **The tests:** they're the alarm that says something broke. Right now we apparently lack them, and no one can justify that.

## What if we just...?
Fix the alarm first. Write tests around the parts that break most. Then pull out one tangled piece at a time and rebuild only that, while the app keeps running.

Does that fail? Sometimes. If the foundation is truly unusable, such as a dead technology nobody can hire for, small repairs won't save it. It's also slower and less exciting than starting fresh.

## What looks silly
Everyone says "rewrite" as if the new version will be tidy by magic. The tidiness comes from habits like tests and clear boundaries, not from a blank page. Also, the team keeps shipping changes into a system they know is fragile, and that has become normal.

## Explained to a ten-year-old
Imagine a giant Lego castle where every piece is glued to its neighbours in ways you can't see. Pull one brick and a tower falls. You could smash it and start over, but you'd forget why you put the secret door there, and you'd probably glue the new one the same way. Better to find which bricks hold the most weight, put a safety net under them, and rebuild one tower at a time.

**Short answer:** probably not a full rewrite. Add tests, find the tangles, and replace piece by piece. Rewrite only if the foundation itself can't be saved.
