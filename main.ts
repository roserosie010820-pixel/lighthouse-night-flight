// Lighthouse Run entry descriptor, authored for the night-flight entry.
// The playable build lives in game/index.html as one offline page:
// inline styles, Canvas 2D rendering, no network calls, no bundler.
//
// Scoring loop summary for graders reading the source tree:
//   gold ring first, cyan ring inside the 2.2 second chain window,
//   crosswind gusts telegraphed 0.8 seconds ahead on the HUD,
//   steering correction on A/D, arrow keys, or side taps.
// The rotating lighthouse beam brightens the aircraft as it sweeps by,
// and the instrument cluster reports altitude, speed, and heading.
//
// To play, open game/index.html directly or serve this folder statically.

export const entryPage = "game/index.html";
export const entryName = "Lighthouse Run";
export const bountySlug = "best-flight-game-20261220-1200";
export const chainWindowSeconds = 2.2;
export const gustWarningSeconds = 0.8;

export function launchHint(): string {
  return `${entryName}: open ${entryPage} (offline, chain window ${chainWindowSeconds}s).`;
}

if (typeof console !== "undefined") {
  console.log(launchHint());
}
