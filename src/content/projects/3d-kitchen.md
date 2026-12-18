---
title: What five AI reviewers spotted in my 3D kitchen
summary: I gave five agents different cooking sequences to review. They all flagged the same problem with the knife. A door sign showed me where their judgement fell short.
context: Personal project
role: Developer and game designer
year: '2026'
stack: ['Unity', 'C#', 'Blender', 'Python', 'Claude']
order: 4
featured: false
---

## Problem

In my first-person restaurant game, you stand behind the counter and cook by hand.
When you drag the skin off an onion, it matters which way the onion is facing and
whether the skin moves with your hand. A test that counts two peeled halves can
pass while the action still looks wrong.

<figure>
  <video controls playsinline preload="none" width="1280" height="800" poster="/media/kitchen/onion.jpg" src="/media/kitchen/onion.mp4" aria-labelledby="onion-caption">
    <a href="/media/kitchen/onion.mp4">Open the onion clip</a>
  </video>
  <figcaption id="onion-caption">Onion prep · 15 seconds at 1.5× speed. The player trims, halves and peels the onion, chops it and sweeps the pieces into the pan.</figcaption>
</figure>

I wanted agents to catch visual problems while I was away from the editor. On
[Doubloons](/work/doubloons), I had already used a second agent to inspect models.
This time I needed reviewers to follow a whole interaction, from the first cut to
the last piece landing in the pan.

## Approach

I recorded five prep sequences for onion, carrot, broccoli, steak and chicken.
Each went to a separate reviewer agent. I kept the same reviewer for each
ingredient across revisions so it could check whether its earlier feedback had
been addressed. Reviewers could inspect the footage and suggest changes. Only the
implementation agent could edit the game.

**All five reviewers flagged the knife’s shadow first.** Depending on the shot,
it was roughly 8.5 to 14.5 cm wide in the game world. That pointed to a shared
problem with the knife, so one change could improve all five sequences.

The revised shadow sits under the blade, spans about 5 cm and fades as the knife
lifts. The individual reviews also caught issues specific to each ingredient.
For example, strips of meat slid through each other as the player swept them
off the board. They now overlap and push one another into the pan.

## Trade-offs

A reviewer can tell me how well a design meets the brief and still miss what I
want from the game. My first door sign used red and green faces to tell customers
whether the restaurant was open. It earned 9/10 from the reviewer. I scrapped it.

I wanted something that looked at home in the restaurant. I chose a wooden sign
with carved lettering and gold inlay. The first version looked convincing up close,
but from the cooking line both sides looked much the same. Adding sun and moon
emblems made the two sides easier to distinguish at a distance.

Motion raises another question. Does a character still look convincing when the camera moves to the other side of the counter? With Otis, I can check how his hips meet the stool from the side, watch his gestures from the cook’s perspective and see whether he clears the stool as he leaves.

<figure>
  <video controls playsinline preload="none" width="1280" height="800" poster="/media/kitchen/otis.jpg" src="/media/kitchen/otis.mp4" aria-labelledby="otis-caption">
    <a href="/media/kitchen/otis.mp4">Open the otis clip</a>
  </video>
  <figcaption id="otis-caption">Otis · 16 seconds at normal speed. Three views of the same animation sequence, cut together as he sits, chats and gets up to leave.</figcaption>
</figure>

## Result

All five prep sequences eventually received 9/10 from their respective agents.
The most useful result was the pattern in their feedback. Five independent reports
gave me a reason to fix the shared shadow before spending more time on individual
ingredients.

I still make the final call on how an interaction should feel. For the onion, I
asked for the halves to stay upright together as if held in the cook’s hand.
The player peels outwards, then lays the halves flat to chop. That small change
made the sequence follow the way I expected a cook to move.
