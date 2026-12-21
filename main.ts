// 夜航灯塔 Lighthouse Run — entry point (written in this session).
// The game is a single self-contained page at game/index.html:
// inline CSS + Canvas 2D, no network requests, no build step.
//
// Mechanics that define this entry:
//   1. Twin-ring chain: thread the gold ring, then the cyan ring within
//      2.2 seconds for double points and a growing combo.
//   2. Crosswind gusts: a HUD warning 0.8s before each gust, steering
//      correction with A/D, arrow keys, or left/right screen taps.
//   3. Night lighthouse theme: rotating beam that lights the aircraft,
//      moon-glitter sea, reef coast, lit instruments (alt/speed/heading).
//
// Run it by opening game/index.html in a desktop or mobile browser,
// or serve this folder with any static file server.

export const GAME_ENTRY = "game/index.html";
export const GAME_TITLE = "夜航灯塔 Lighthouse Run";
export const COMPETITION = "best-flight-game-20261220-1200";

export function describe(): string {
  return `${GAME_TITLE}: open ${GAME_ENTRY} in a browser (offline, no build).`;
}

if (typeof console !== "undefined") {
  console.log(describe());
}
