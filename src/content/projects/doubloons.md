---
title: Doubloons — from one task per chat to independent AI review
summary: I built a playable Unity prototype in three days. As the game grew, I changed how I briefed Codex, checked its work and handed decisions between sessions.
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

## Problem

In Doubloons, you steer a pirate ship through waves of enemy ships, fire broadside cannons
and collect upgrades. I built the prototype in Unity with Codex, working in short sessions
in my spare time.

Starting a fresh chat kept token use down, but each new session needed to know what to
build, which decisions still stood and what I had already tested. A particularly costly
mistake would be to read an old design note and repeat a change I had already approved.

## Approach

### 11 September · One task per chat

My first roadmap told Codex to take the first unchecked task, read only its linked
references, verify the change in Unity, update the progress log and stop. I decided when
to continue. For the first milestone, I took the ship out on open water and checked that
it coasted when I released the throttle.

For combat, I condensed ten planned tasks into seven that each fit a fresh chat. That
gave me a useful way to judge the size of a task. Could the next session start work on
enemy damage knowing how the previous session had implemented cannon fire?

![Gameplay screenshot from above: the player's ship sails on clear turquoise water between two low-poly tropical islands, one with a lookout tower and hut.](../../assets/projects/doubloons/islands-and-water.png)

_The world: islands to navigate around, and custom water with travelling waves, transparent shallows
and a wake that follows the surface._

### 29 September · Delegating a complete change

By the end of September, I could give Codex a whole gameplay change and let it work
through the implementation and checks. Take the whirlpools. I wanted them to pull ships
in, sweep them sideways and turn them **three times as strongly**.

Simply tripling a setting could leave the ship moving exactly as before. The physics
code capped acceleration. I asked Codex to check the actual effect on ships while
keeping the whirlpool’s radius, timing and damage rules fixed.

The check compared ships starting at the same position and velocity before and after
the change. All **40 matched physics cases** passed. That answered the engineering
question. Whether escaping a whirlpool was still fun was mine to decide in playtesting.

### 3 October · Giving a second agent the review

I connected Codex to Unity and Blender through MCP. For model reviews, I gave a second
agent a written rubric in `model-review.md`. It had to inspect the imported model under
the game’s lighting and camera, identify visible defects and prioritise fixes. If the
available views were insufficient, it had to ask for more before passing the model.

![The Kraken model at revision five: a faceted, hand-painted head and curling tentacles with rows of suckers, rising from the sea between islands and small ships.](../../assets/projects/doubloons/kraken-r05.png)

_Earlier candidates scored 6/10 and 7/10. The fifth revision, shown here, scored 8/10.
I then asked for 20% longer tentacles and accepted revision six myself._

### 4 October · Making it safe to stop

When I decided to rethink the game, three more models were still queued. An agent
following the original “first unchecked task” rule could have picked up the Ghost Ship
the next morning. I marked all three as cancelled and archived the old queue.

I kept three files separate so a fresh session could answer three different questions.

- **What’s assigned?** `roadmap.md` explicitly said there was no active assignment.
- **What’s verified?** `progress.md` recorded that the active enemy limit had risen from
  60 to 120. The settings had been checked, but performance at that density was untested.
- **How does it work?** `architecture.md` indexed the systems by topic and gave current
  code and saved settings precedence over measurements in old reports.

## Trade-offs

Every time I changed direction, I had to update the roadmap and retire stale instructions.
Keeping that record took time, but it meant I could hand over a specific task without
replaying weeks of conversations.

I reviewed the generated code and kept gameplay decisions with me. A test can check the
ship’s turn rate. I had to play it to decide whether the turn felt responsive while the
ship still carried its weight.

## Result

Three days after the first commit, I could sail, fight waves of enemies and restart after
losing. By day five the upgrade loop worked. The prototype grew to include five enemy
roles, 20 weapons, upgrades and treasures, and custom water.

![The level-up screen: three upgrade cards for Incendiary Shot, Broadside and Chain Shot, each with an icon, description and Ban button, above a Reroll button with three rerolls left.](../../assets/projects/doubloons/upgrade-choice.png)

_The level-up screen: three offers per level, with rerolls and one ban per run._

I paused Doubloons before release. The part I want to carry into my next project is the
handover process. It’s why I’m planning an IDE where agents from different providers can
share a task queue, project notes and the evidence behind each completed task.
