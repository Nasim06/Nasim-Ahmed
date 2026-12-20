---
title: "Five reviewers, one knife shadow"
summary: "I asked five AI agents to watch different ingredients being prepared in my Unity restaurant game. They all picked out the same detail first."
context: Personal project
role: Developer and game designer
year: '2026'
stack: ['Unity', 'C#', 'Blender', 'Python', 'Claude']
order: 3
cover: ../../assets/projects/kitchen/street.png
coverAlt: A sunlit street outside the restaurant, lined with colourful shopfronts and bunting.
---

In my first-person restaurant game, the player does the prep by hand. I recorded
five short clips of the player preparing an onion, a carrot, broccoli, steak and
chicken. Each reviewer watched one clip. All five came back to me about the knife.

Its shadow was between 8.5 and 14.5 cm wide in the game world. I’d split the
reviews by ingredient, and the first thing they’d found was something I could
fix once for the entire kitchen. The shadow now sits under the blade, spans
about 5 cm and fades as the knife lifts.

<figure>
  <video controls playsinline preload="none" width="1280" height="800" poster="/media/kitchen/onion.jpg" src="/media/kitchen/onion.mp4" aria-labelledby="onion-caption">
    <a href="/media/kitchen/onion.mp4">Open the onion clip</a>
  </video>
  <figcaption id="onion-caption">Onion prep · 15 seconds at 1.5× speed. The player trims, halves and peels the onion, chops it and sweeps the pieces into the pan.</figcaption>
</figure>

Watch what happens just after the knife cuts the onion in two. The halves stay
upright together, as if the cook were holding them. You pull the skins outwards
and only then lay the halves flat to chop.

It took a few tries to get that order right. In one version the halves fell flat
straight away, so the skin lifted off the top. The player ended up with a peeled
onion either way. Watching the movement back was what made me ask for another pass.

## What I leave to a reviewer

I’d tried independent model reviews on [Doubloons](/work/doubloons). Here I wanted
each agent to follow a whole action and then watch the next version to see whether
its feedback had been addressed. The reviewer could suggest changes. A separate
agent made the edits.

For a character like Otis, even the camera angle changes what I can judge. From
the cook’s side of the counter I can see his expression and gestures. From the
side I can tell whether he actually sits on the stool.

<figure>
  <video controls playsinline preload="none" width="1280" height="800" poster="/media/kitchen/otis.jpg" src="/media/kitchen/otis.mp4" aria-labelledby="otis-caption">
    <a href="/media/kitchen/otis.mp4">Open the otis clip</a>
  </video>
  <figcaption id="otis-caption">Otis · 16 seconds at normal speed. Three views of the same animation sequence, cut together as he sits, chats and gets up to leave.</figcaption>
</figure>

The restaurant’s door sign gave me the clearest sense of where to draw the line.
My original brief called for red and green faces to signal whether we were open.
The reviewer gave the sign 9/10. I took it down.

I wanted a piece of carved wood with gold lettering. Up close, I liked it straight
away. From the cooking line, the two sides looked almost identical. A sun on one
side and a moon on the other made the difference clear from across the room.

That’s the distinction I keep coming back to when I write a brief. I can ask an
agent to check whether I can read a sign from the stove. It’s up to me to decide
whether that sign belongs in the restaurant.
