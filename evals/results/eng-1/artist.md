**The artist's view**

A five-year-old codebase isn't just a mess. It's a city that grew without a plan. Every odd alley exists because someone solved a real problem there. The beauty is that it has *memory*. It holds five years of what your users actually needed, including edge cases no spec ever captured. A rewrite throws away that memory and keeps only the tidy blank page.

**The creative idea: the Living Map, then the Quiet Replacement**

Treat the app like a coastline you're redrawing, not a building you're demolishing. Here is how I'd present it to the team:

1. **Draw the map first.** Put one large wall or board in front of the team. Show the modules as districts, and draw every "this broke something unrelated" incident as a red thread between them. Within a week you'd see where the tangles are. I'm imagining this visual; I'm not stating what your map would show. Most teams find the red threads cluster around two or three knots, not the whole app.
2. **Replace one district at a time.** Pick the knot that hurts most. Build its replacement beside the old one, route traffic to it, and retire the old one. Keep going. The app is reborn gradually and never goes dark.
3. **Celebrate each retirement.** Mark each retired piece with a small ritual, such as a ticket framed as a "memorial." People move faster when progress is visible and feels good.

This would move people because it replaces dread ("we're stuck in the old thing") with a story of steady, visible renewal. It gives the team hope without the betrayal of a long rewrite that ships nothing for a year.

**One honest weakness**

The map can become a pretty poster that nobody acts on. Mapping feels like progress and isn't. Fix this by setting a firm limit: the map is done in one week, and the first district's replacement starts the week after. The map's only job is to pick the target.

**My direct answer**

I can't see your code, so this is a judgment and not a measurement. In general, don't rewrite from scratch. Rewrites usually take longer than planned and lose hidden behavior. A rewrite makes sense only if the technology itself is dead or unsupported. Otherwise, add tests around the painful areas first, then replace the app piece by piece.
