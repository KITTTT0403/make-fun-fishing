/**
 * Golden Hour Fishing — entry point.
 *
 * The playable game ships as a single self-contained file at
 * `game/index.html` (vanilla HTML/CSS/JS, no build step, no dependencies),
 * so it can be opened directly in any modern browser or served statically.
 *
 * Game systems implemented in game/index.html:
 *  - Cast: hold to charge power, release to cast; distance drives fish rarity.
 *  - Hook: reaction timing when the bobber dives.
 *  - Reel: hold/release line-tension mini-game (avoid the red zone).
 *  - Six fish species, 90-second rounds, score + persistent best score.
 */
export const GAME_ENTRY = "game/index.html";
export const ROUND_SECONDS = 90;
export const FISH_SPECIES = [
  "Common Minnow",
  "Sunset Perch",
  "Golden Koi",
  "River Pike",
  "Moonlit Catfish",
  "Ancient Dragon Carp",
] as const;

export function launch(): void {
  window.location.href = GAME_ENTRY;
}
