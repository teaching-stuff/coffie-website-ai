import { COFFEES } from '../data/coffees';
import type { CoffeeItem, CompassState } from '../types/coffee';

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function getCompassMatch(compass: CompassState): CoffeeItem {
  const { temp, note, vibe } = compass;
  let best: CoffeeItem = COFFEES[0];
  let bestScore = -1;

  for (const coffee of COFFEES) {
    let score = 0;
    if (coffee.temp === temp) score += 4;
    if (coffee.noteKey === note) score += 5;
    if (coffee.vibe === vibe) score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = coffee;
    }
  }

  return best;
}

export function getTempServingNote(temp: CompassState['temp']): string {
  return temp === 'iced'
    ? 'Served over crystal hand-cut ice'
    : 'Steamed & served in pre-warmed stoneware';
}
