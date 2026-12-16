# Castaway — Desert Island Survival

Survive on a deserted island with nothing but your bare hands. Use all your survival
knowledge, skills, and ingenuity to stay alive. Every decision matters. Can you survive?

낯선 무인도에 떠밀려 온 한 사람이 맨손으로 살아남는 웹 생존 게임입니다. 파편을 줍고,
코코넛으로 물과 식량을 얻고, 불을 피우고, 도구와 사냥으로 넘어가 동굴의 왕도마뱀을
잡으면 구조됩니다. 12가지 목표, 체온 시스템, 낚시, 자동 저장을 갖췄습니다.

## Play

https://jiniww-netizen.github.io/Castaway/

## Features

- **3D island** — sea, sky, palms and creatures rendered with three.js (r128, bundled in `vendor/`).
- **Survival systems** — thirst, hunger, body temperature, stamina; death shows the cause and you wash up on another shore.
- **12 objectives** — from first coconut to the cave boss, with progress tracked in game.
- **Fishing** — rod, cast, and timed reel-in minigame.
- **Korean / English** — one-tap language switch, fully translated (no leftover Korean in English mode).
- **Auto-save** — every 10 seconds and on page hide; continue where you left off.
- **Single file** — everything runs from `index.html` with no build step and no external JS CDN.

## Controls

- Move: on-screen D-pad or arrow keys / WASD
- Interact: buttons shown at the bottom (pick up, craft, eat, drink, light fire, fish)
- Language: KO / EN button on the top bar

## Tech

`index.html` (HTML + CSS + inline JS) · `vendor/three.min.js` (three.js r128) · `.nojekyll`
for GitHub Pages.

## License

© jiniww-netizen. All rights reserved.
