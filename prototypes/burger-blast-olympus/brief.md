# Game Brief: Burger Blast Olympus

## In your words
Okay, with this new GitHub connector game studio, can you make me a Fortnite type game with similar graphics and similar third person point of view and character movement? Can you make the characters Owen, Yoon, and John Amoglian? Made up names, by the way. You could choose one of these two people to go shoot non-playable characters, NPC monsters from Greek mythology, but you're not using guns. You're using Osmar Marcos, a mini person, and he shoots burgers out of his mouth. And you shoot these monsters, and each level you grow bigger and you recruit more people, and these new people will help you kill the monsters. These people are named not Owen. These people are named Michael, Alex, Landon, Marnik, Mr. Wiederman, and Miss Todd. These are all made up names. And you can also have a special up move where you take Osmar, you set him on the ground, and you stomp his head in, and he like throws bombs everywhere.

**Pitch:** Pick Owen, Yoon or John Amoglian, aim Osmar Marcos (a tiny man who fires burgers from his mouth) at the monsters of Greek myth, and grow bigger and gather a squad level after level until the Hydra falls.

**Genre:** third-person action shooter, wave-based co-op horde against AI monsters *(inferred (strong))*

**Controls:** WASD to run, mouse to aim (click the game to lock the mouse), left click or hold to fire burgers, Space to jump, Shift to sprint, Q for the Osmar Stomp when its meter is full, Esc or P to pause, M to mute *(guessed)*

**Question:** Is aiming a burger-spitting little man at mythical monsters, while your squad grows each level, fun in a bright third-person shooter?

**Hooks:** Osmar Marcos is the weapon: a mini person held in front of you who spits burgers. The Osmar Stomp special: set him down, stomp his head, and he sprays bombs everywhere. Each level you grow bigger and a new named friend joins and fights beside you.

**Intent:** payoff builds *(you said: grow bigger and recruit more each level)*

## Look and references
- Look: bright, stylized cartoon 3D in the spirit of the genre named ("Fortnite type... similar graphics"): chunky rounded low-poly figures with big heads and hands, saturated colours, soft sky-blue sky, a green grassy island ringed by turquoise sea, white marble Greek ruins (broken columns, a small temple, stairs), round olive trees and bouncy hills. Palette roles: heroes in warm primaries (Owen red, Yoon purple, John Amoglian green), allies each with their own colour and hat, monsters in earthy and sickly tones (bronze, olive, stone grey, plum) so they read against the green, burgers golden-brown with a green lettuce line. Signature detail: Osmar Marcos, a little man in a tiny suit and moustache, held out at arm's length, whose mouth opens wide with each burger. Every figure drawn, no emoji, no plain circles.
- References: "Fortnite type" (you said) gives the genre feel only: the bright cartoon 3D, the over-the-shoulder third-person camera, quick run-and-jump movement and a centre crosshair. Its characters, art, UI, logos, map, building and name are not copied.
- View: 3D · Camera: third person, over the right shoulder, mouse-look orbit, close behind the hero, pulling back as the hero grows.

## First minute
The title shows the three heroes side by side; you pick one with 1, 2 or 3 (or a click). Level 1 starts on the island, near the beach, with Osmar in your hands. A prompt says "Click to aim, hold to blast". Harpies flap in from the edge of the island; a held click sprays burgers and each burger hit makes the harpy flinch and squawk. Run with WASD and jump over a broken column to reach the last one. The Stomp meter fills with each hit; when it glows the HUD says "Q: OSMAR STOMP", and the first stomp blows up the next group of harpies in a ring of bombs. Clearing the level: you grow, Michael runs in from the edge of the map, and level 2 begins with him at your side.

## Challenge
Level 1 is gentle (harpies only). The first real trouble comes in level 2 (around minute 2), when minotaurs charge in a straight line and hit hard, so you have to sidestep or jump. Level 3 adds cyclopes that throw boulders from range; level 4 adds gorgons whose gaze slows you; level 5 mixes all four in bigger numbers; level 6 is the Hydra, a boss with several heads that each must be knocked out, with harpies circling. A loss (your health hits zero) ends the run: game over, and you restart from level 1. Allies who are knocked down get back up after a few seconds. Growing bigger gives you more health and bigger burgers, but also a bigger target.

## Core loop
- Run and aim Osmar at the monsters, firing burgers.
- Hits fill the Stomp meter; spend it on the Osmar Stomp to clear a crowd.
- Clear every monster in the level to grow bigger and recruit the next friend.
- The next level brings more and tougher monsters; the run ends on the Hydra's defeat or your own.

## Goal & fail state
- Win: clear all 6 levels and defeat the Hydra.
- Lose: your health reaches zero; game over, restart from level 1.

## Features
- [ ] Hero select: Owen, Yoon or John Amoglian, each with their own look
- [ ] Third-person over-the-shoulder camera with mouse aim, run, sprint and jump
- [ ] Osmar Marcos, the mini man who fires burgers from his mouth, as the only weapon
- [ ] Osmar Stomp special: set him down, stomp, and bombs fly out in every direction
- [ ] Greek monsters: harpy (flies and swoops), minotaur (charges), cyclops (throws boulders), gorgon (slowing gaze), each attacking differently
- [ ] The Hydra boss on the last level, with heads to knock out
- [ ] Six levels; after each one the hero grows bigger
- [ ] Recruits who fight beside you: Michael, Alex, Landon, Marnik, Mr. Wiederman and Miss Todd
- [ ] HUD: health, Stomp meter, level, monsters left, squad names; pause, mute, game over and win screens

## Your systems
- picking one of the heroes · in the slice
- Osmar's burger shooting · in the slice
- the Osmar Stomp special move · in the slice
- growing bigger each level · in the slice
- recruiting more people who help kill monsters · in the slice
- levels · in the slice

## Keep
-

## Avoid
- Guns: you are "not using guns"
- Copying Fortnite's name, characters, art, UI, logos, map or building

## Out of scope
- Online play with other people: needs a server (the squad are AI friends instead)
- Building walls and ramps mid-fight: add it as a feature
- More maps, a hero shop or cosmetics: change it after play
- Gamepad and phone controls: change it after play

## Build order
1. The slice: hero select, the island, Osmar burger shooting, harpies and minotaurs, the Stomp, grow and recruit between levels, game over on death and a win after the Hydra on level 6.
2. Cyclops, gorgon and the Hydra boss, with their own attacks.
3. Feel: hit pops, sounds, screen shake, squad banter text.

---
**Kill condition:** if aiming Osmar still feels floaty or the monsters feel like targets that don't fight back after two tuning rounds. *(guessed)*

**Who it's for / what they feel:** friends who like silly cartoon shooters; the feeling is a goofy power trip that grows each level. *(guessed)*

**Games you love / don't:** Fortnite (the look, the third-person camera and movement).
