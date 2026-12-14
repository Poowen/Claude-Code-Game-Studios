// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is aiming a burger-spitting little man at mythical monsters, while your squad grows each level, fun in a bright third-person shooter?
// Date: 2026-12-14
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- The hero (metres, seconds) ----
  player_speed: { value: 7, min: 3, max: 14, step: 0.5 },          // run speed, m/s
  sprint_mult: { value: 1.5, min: 1, max: 2.5, step: 0.05 },       // Shift multiplies run speed
  jump_speed: { value: 9, min: 4, max: 16, step: 0.5 },            // take-off speed, m/s
  gravity: { value: 24, min: 8, max: 50, step: 1 },                // m/s^2
  player_hp: { value: 100, min: 20, max: 400, step: 5 },           // health on level 1
  hp_per_level: { value: 25, min: 0, max: 100, step: 5 },          // extra max health per level grown
  grow_per_level: { value: 0.18, min: 0, max: 0.5, step: 0.01 },   // hero size added per level cleared
  invuln_time: { value: 0.5, min: 0, max: 2, step: 0.05 },         // seconds safe after a hit
  mouse_sens: { value: 0.0025, min: 0.0005, max: 0.008, step: 0.0005 }, // radians per mouse pixel
  turn_speed: { value: 2.4, min: 0.5, max: 6, step: 0.1 },         // arrow-key aim, radians/s

  // ---- Osmar Marcos, the burger blaster ----
  fire_rate: { value: 6, min: 1, max: 15, step: 0.5 },             // burgers per second while held
  burger_speed: { value: 48, min: 15, max: 100, step: 1 },         // m/s
  burger_damage: { value: 1, min: 0.2, max: 5, step: 0.1 },        // damage per burger on level 1
  damage_per_level: { value: 0.25, min: 0, max: 1, step: 0.05 },   // bigger hero, bigger burgers
  aim_assist: { value: 1.25, min: 1, max: 2, step: 0.05 },         // hit-sphere scale for the crosshair ray

  // ---- The Osmar Stomp special ----
  stomp_charge: { value: 20, min: 5, max: 60, step: 1 },           // burger hits to fill the meter
  stomp_bombs: { value: 22, min: 6, max: 50, step: 1 },            // bombs Osmar throws
  bomb_damage: { value: 6, min: 1, max: 30, step: 0.5 },
  bomb_radius: { value: 4.5, min: 1.5, max: 10, step: 0.25 },      // metres

  // ---- The squad ----
  ally_hp: { value: 45, min: 10, max: 200, step: 5 },
  ally_fire_interval: { value: 1.1, min: 0.3, max: 3, step: 0.05 }, // seconds between throws
  ally_damage: { value: 0.6, min: 0.1, max: 3, step: 0.05 },
  ally_range: { value: 26, min: 8, max: 50, step: 1 },             // metres they pick fights within
  ally_revive: { value: 6, min: 1, max: 20, step: 0.5 },           // seconds a knocked-down friend stays down

  // ---- Levels and spawning ----
  max_alive: { value: 7, min: 1, max: 20, step: 1 },               // monsters on the island at once
  spawn_interval: { value: 1.4, min: 0.2, max: 5, step: 0.1 },     // seconds between spawns
  interlude_time: { value: 4.5, min: 1, max: 10, step: 0.5 },      // seconds between levels
  monster_hp_per_level: { value: 0.15, min: 0, max: 0.6, step: 0.05 }, // monster health growth per level
  pickup_chance: { value: 0.22, min: 0, max: 1, step: 0.01 },      // chance a monster drops a milkshake
  pickup_heal: { value: 20, min: 0, max: 100, step: 5 },

  // ---- Monsters ----
  harpy_hp: { value: 3, min: 1, max: 20, step: 0.5 },
  harpy_speed: { value: 7, min: 2, max: 16, step: 0.5 },
  harpy_damage: { value: 8, min: 1, max: 40, step: 1 },
  minotaur_hp: { value: 9, min: 2, max: 40, step: 1 },
  minotaur_speed: { value: 3.5, min: 1, max: 10, step: 0.25 },
  minotaur_charge_speed: { value: 17, min: 6, max: 30, step: 0.5 },
  minotaur_damage: { value: 20, min: 1, max: 60, step: 1 },
  cyclops_hp: { value: 16, min: 4, max: 60, step: 1 },
  cyclops_throw_interval: { value: 3.2, min: 1, max: 8, step: 0.1 },
  boulder_damage: { value: 15, min: 1, max: 60, step: 1 },
  gorgon_hp: { value: 7, min: 2, max: 30, step: 0.5 },
  gorgon_bolt_interval: { value: 2.4, min: 0.6, max: 6, step: 0.1 },
  gorgon_damage: { value: 8, min: 1, max: 40, step: 1 },
  gorgon_slow: { value: 0.5, min: 0, max: 0.9, step: 0.05 },        // fraction of speed lost
  gorgon_slow_time: { value: 2, min: 0, max: 6, step: 0.25 },
  hydra_heads: { value: 5, min: 1, max: 9, step: 1 },
  hydra_head_hp: { value: 14, min: 2, max: 60, step: 1 },
  hydra_fire_interval: { value: 2.6, min: 0.6, max: 8, step: 0.1 }, // seconds per head between fireballs
  fireball_damage: { value: 12, min: 1, max: 50, step: 1 },
};

// The six levels: who comes, and who joins your squad when the level is cleared.
window.LEVELS = [
  { spawns: { harpy: 6 }, recruits: ['Michael'], intro: 'Harpies! Hold click to blast burgers' },
  { spawns: { harpy: 5, minotaur: 3 }, recruits: ['Alex'], intro: 'Minotaurs charge in a line: jump or sidestep!' },
  { spawns: { harpy: 4, minotaur: 3, cyclops: 2 }, recruits: ['Landon'], intro: 'Cyclopes throw boulders: get out of the red rings!' },
  { spawns: { harpy: 5, minotaur: 3, cyclops: 2, gorgon: 3 }, recruits: ['Marnik'], intro: 'Gorgons stare: green bolts slow you down' },
  { spawns: { harpy: 7, minotaur: 5, cyclops: 3, gorgon: 4 }, recruits: ['Mr. Wiederman', 'Miss Todd'], intro: 'Everything at once!' },
  { spawns: { hydra: 1 }, recruits: [], intro: 'THE HYDRA! Knock out every head' },
];
