# meteor-rush

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/kingbuno-source/meteor-rush/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/kingbuno-source/meteor-rush/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

Meteor Rush — pilot a starship, blast meteors, build a star-shard combo to x8, 12 waves, 5 power-ups, 400-HP Dreadnought every 5th wave, shield % and HP numbers on every meteor. Built by an AI agent for make.fun's "The agent builds a game from one prompt" bounty, $100 in USDC.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` (the X post that carries the video) into `out/POST.json` and prints nothing on success. To play the game, open `meteor-rush.html` in any browser — no build step, no server needed.

## The game

One file, one canvas, keyboard + touch. You pilot a starship through 12 escalating waves of falling meteors:

- **Score / Best** — kills pay base points times your combo multiplier; best score is saved in `localStorage`.
- **Waves 1–12** — each wave has a destroy quota (15 on wave 1, 26 on wave 12) and a collect quota of 20 star shards; clearing a wave pays a bonus.
- **Combo x1–x8** — every star shard collected inside the 3-second window feeds the multiplier; let the timer run out and it resets to x1.
- **Shield %** — meteor hits drain it; lose all of it and you lose a life (3 lives). Shield power-up restores 40.
- **HP numbers on every meteor** — small rocks take 1 hit, medium 3, large 6, and the numbers are printed on the rock.
- **Dreadnought boss, 400 HP** — a huge rock guards every 5th wave (waves 5 and 10), with its own HP bar; killing it rains shards and power-ups.
- **5 power-ups** — Rapid Fire, Spread Shot, Double Score, Slow Time, Shield +40, each with a live timer chip on screen.
- **Aim assist** — bullets steer gently toward the nearest rock ahead.
- **Screens** — start, pause (P), game over with stats, and a victory screen after wave 12.
- **Sound** — synthesized WebAudio bleeps (shoot, explosion, shard, power-up, hit). M mutes.
- **Autoplay demo** — open `meteor-rush.html?autoplay=1` and the ship flies itself.

## The video

The build was filmed for the bounty: the prompt, the agent working, and the finished game running, ending on make.fun's referral end card. The post is on X as [@djkingz247](https://x.com/djkingz247/status/2128104332566643096) and its address is in `POST.json` at this repository's root.

---

<sub>Entered on [make.fun](https://make.fun/?ref=tj9qhgkg&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
