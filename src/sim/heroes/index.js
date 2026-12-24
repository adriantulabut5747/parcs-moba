import './first.js';
import './second.js';
import { HERO } from '../registry.js';
import { TRIM, trim } from './trim.js';
trim(HERO, TRIM);
export { HERO };
// The order on the hero screen.
export const ROSTER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// Written and playable by the bots, but not on the screen until their figures are finished.
export const NEXT = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
