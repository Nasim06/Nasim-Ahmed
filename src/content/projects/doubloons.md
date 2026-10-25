---
title: Directing an AI agent to build a 3D game
summary: A documentation-driven workflow that let an AI coding agent build a Unity naval roguelite, playable in three days and about 28,000 lines of C# in under a month.
context: Personal project
role: Solo developer and workflow designer
year: '2026'
stack: ['Unity 6', 'C#', 'Codex CLI', 'MCP', 'Blender', 'Python']
outcomes:
  - value: '3 days'
    label: 'to a playable combat prototype'
  - value: '28k'
    label: 'lines of C# in under a month'
  - value: '8/10'
    label: 'independent review gate for every 3D model'
cover: ../../assets/projects/doubloons/fleet-battle.png
coverAlt: "Gameplay screenshot: the player's small pirate ship faces a dense formation of about forty red navy ships on bright turquoise water, with explosions, a trail of gold coins and a palm-tree island in the distance."
order: 3
desktop:
  icon: folder-game
---

## Problem

Doubloons is a third-person naval horde-survival game: Vampire Survivors at sea. You sail a pirate
ship through waves of navy ships, collect doubloons and build up weapons and upgrades between fights.
I wanted to see how far I could take it with an AI coding agent, on an ordinary ChatGPT Plus plan,
in my spare time.

AI agents are fast, but on a project this size they fail in predictable ways. They lose track of
earlier decisions once a conversation gets long, drift beyond what was asked, and report success
without checking. On a usage-capped plan they also burn through the budget if they re-read the whole
project every session. The real problem wasn't writing game code; it was keeping an agent productive
and honest over weeks of work.

## Approach

I treated documentation as the interface between me and the agent. I used the Codex CLI, connected
to the Unity editor and to Blender through MCP servers, so the agent could edit scenes, run C# inside
the editor, read the console, and build and export 3D models itself.

![Gameplay screenshot from above: the player's ship sails on clear turquoise water between two low-poly tropical islands, one with a lookout tower and hut.](../../assets/projects/doubloons/islands-and-water.png)

_The world: islands to navigate around, and custom water with travelling waves, transparent shallows
and a wake that follows the surface._

- **A short entry point.** Every session started from a one-page `agent.md` that pointed to focused
  docs: game design, how the game should feel, architecture, coding conventions, art style and
  current progress. The agent read only what the current task needed. Long references, like the
  architecture doc, were written to be read one section at a time, and finished history moved to an
  archive so it stopped costing tokens.
- **One task at a time.** A roadmap broke the game into milestones of small tasks, each with
  acceptance criteria. The agent took the first unchecked task, validated it, recorded the result
  and stopped until I said "next". I owned playtesting and how the game felt, and signed off a manual
  checklist at the end of each milestone.
- **Cheapest checks first.** The agent proved its work with compile and configuration checks before
  reaching for slower in-editor tests, and saved evidence for every task: over 500 test and report
  files and around 4,100 screenshots.
- **An independent reviewer for art.** When the agent built a 3D model, a separate reviewer agent
  scored each version from 1 to 10 against a written rubric. It had to look at rendered images rather
  than take the builder's word for it. Nothing passed below 8, and the rubric explicitly banned
  raising a score just to end the loop.

![The Kraken model at its first revision: a smooth, featureless red head with oversized eyes and stiff tentacles, rising beside a flat green cliff.](../../assets/projects/doubloons/kraken-r01.png)

![The Kraken model at revision five: a faceted, hand-painted head and curling tentacles with rows of suckers, rising from the sea between islands and small ships.](../../assets/projects/doubloons/kraken-r05.png)

_The Kraken at its first revision (top) and at revision five, which the reviewer passed at 8/10
after scoring earlier versions 6 and 7._

## Trade-offs

- **Docs cost time.** Writing and maintaining around 29,000 words of documentation is real work, and
  stale docs actively mislead an agent. I paid that cost up front because it made every later
  session cheaper and more predictable.
- **Control versus speed.** Stopping after every task kept the agent in scope, but meant I had to be
  there to say "next". For well-understood work I authorised a whole milestone as one batch instead.
- **I kept judgement of feel.** The agent could prove a system worked; it couldn't tell whether
  sailing felt good. Keeping playtesting and balance with me was slower, but it stopped the agent
  "fixing" things that weren't broken.
- **Budget versus thoroughness.** On a usage-capped plan, every file read counts. Indexed docs and
  cheapest-first validation were as much about staying within limits as about quality.
  [PLACEHOLDER] Did you hit the plan's limits, and how did you adapt?

## Result

Three days after the first commit the game was playable: sailing with momentum, broadside cannons,
collisions, enemy waves, game over and restart, with sound and effects. Within five days it had the
full upgrade loop. Over about three and a half weeks it grew to roughly 28,000 lines of C#, with 20
weapons, upgrades and treasures, five enemy types, up to 120 ships on screen, custom water and a
reworked low-poly art style whose models the agent built in Blender.

![The level-up screen: three upgrade cards for Incendiary Shot, Broadside and Chain Shot, each with an icon, description and Ban button, above a Reroll button with three rerolls left.](../../assets/projects/doubloons/upgrade-choice.png)

_The level-up screen: three offers per level, with rerolls and one ban per run._

I didn't finish or release the game; I stopped while rethinking its format. The bigger takeaway was
the workflow. Clear written context, small scoped tasks and independent verification are what turn
an AI agent from a fast typist into something you can trust with a real project.

[PLACEHOLDER] Link a gameplay video here once it's recorded.
