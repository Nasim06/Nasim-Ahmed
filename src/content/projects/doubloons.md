---
title: "Doubloons and the art of a good handover"
summary: "I built a playable naval game in Unity in three days. Keeping it going for weeks meant finding a way to start a fresh chat without losing the decisions I’d already made."
context: Personal project
role: Solo developer and workflow designer
year: '2026'
stack: ['Unity 6', 'C#', 'Codex CLI', 'MCP', 'Blender', 'Python']
outcomes:
  - value: '3 days'
    label: 'to a playable combat prototype'
  - value: '40'
    label: 'matched physics cases for one gameplay change'
  - value: '8/10'
    label: 'independent visual review of Kraken revision five'
cover: ../../assets/projects/doubloons/island-skirmish.png
coverAlt: "Gameplay screenshot: the player's blue-trimmed pirate ship is surrounded by four red navy ships beside a rocky palm-tree island, with gold doubloons and a treasure chest floating on turquoise water."
order: 3
desktop:
  icon: folder-game
---

The first thing I wanted to get right was what happened when I let go of the
throttle. The ship needed to coast. Stop too quickly and it felt weightless.
Drift too far and it became hard to line up a broadside.

That was one of the checks I ran myself on the first open-water prototype of
Doubloons. By day three I could fire the cannons, fight waves of ships and start
again after losing. By day five I could choose upgrades between fights.

![The level-up screen: three upgrade cards for Incendiary Shot, Broadside and Chain Shot, each with an icon, description and Ban button, above a Reroll button with three rerolls left.](../../assets/projects/doubloons/upgrade-choice.png)

_The upgrade screen offered three choices each time I levelled up._

## What a fresh chat needs

At first I gave Codex one task at a time. It would take the first unchecked item
on the roadmap, read the references linked from it, check its work in Unity and
update the progress log. Then it stopped until I said “next”.

I broke combat into seven tasks small enough to fit into separate chats. To work
on enemy damage, a new session needed to understand how cannon fire worked.
It had little use for the conversation about how much the ship should drift.

I kept the roadmap for assignments and the progress log for what had actually
been checked. Longer documents were indexed by topic. I even marked the steering
adjustments as already applied. Otherwise a fresh agent could read my request for
tighter turns and increase the turn rate a second time.

![Gameplay screenshot from above: the player's ship sails on clear turquoise water between two low-poly tropical islands, one with a lookout tower and hut.](../../assets/projects/doubloons/islands-and-water.png)

_The wake follows the surface of the waves as the ship turns._

## Three times the pull

By late September I was comfortable handing over a complete gameplay change.
I asked Codex to make the whirlpools three times as strong.

The physics code capped acceleration. Tripling a number in the settings could
leave a ship moving exactly as before. So I specified what needed to change
about the ship’s motion and what should stay fixed. The whirlpool had to pull,
sweep and turn ships three times as strongly, with the same radius, timing and
damage rules.

Codex compared ships starting at the same position and velocity before and
after the change. All 40 matched physics cases passed. I still had a question
to answer with the controls in my hands. Was it fun to try to escape?

## A second pair of eyes on the Kraken

For the artwork I connected Codex to Blender and Unity through MCP. I gave a
second agent a different job. It had to inspect the imported model under the
game’s lighting, identify visible defects and prioritise fixes. If it couldn’t
see enough to judge, it had to ask for another view.

![The Kraken model at revision five: a faceted, hand-painted head and curling tentacles with rows of suckers, rising from the sea between islands and small ships.](../../assets/projects/doubloons/kraken-r05.png)

_The fifth revision scored 8/10 after earlier candidates scored six and seven._

I asked for one last change to the Kraken. Keep the body the same size and
make the tentacles 20% longer. I accepted that version myself. The idea of
keeping the reviewer separate from the builder went with me into my
[next game, a first-person kitchen](/work/3d-kitchen).

I paused Doubloons before release to rethink the format. Three more models
were queued, starting with a ghost ship. I marked them as cancelled and
archived the old roadmap. After weeks of teaching Codex how to find the next
task, the last thing I needed to tell it was that there wasn’t one.
