/**
 * Site-wide behavior loaded once by the base layout:
 * plays a click for any element with data-sound="key|detent|switch".
 */
import { play, type Sound } from "./sound";

document.addEventListener("pointerdown", (event) => {
  const target = (event.target as Element).closest<HTMLElement>("[data-sound]");
  if (target) play(target.dataset.sound as Sound);
});
