import type * as THREE from 'three';
import { besideTrail } from './trail';
import { seededRandom } from './maths';
import { SUMMIT_DISTANCE } from './mountain';

export type PlantKind = 'pine' | 'round' | 'bush' | 'rock';

export interface Placement {
  kind: PlantKind;
  spot: THREE.Vector3;
  size: number;
  turn: number;
}

const random = seededRandom(7);

export function scatterAlongTrail(): Placement[] {
  const placements: Placement[] = [];
  for (let distance = 2; distance < SUMMIT_DISTANCE - 4; distance += 1.6) {
    placements.push(placeAwayFromTrail(distance));
    if (random() < 0.5) {
      placements.push(placeAtTrailEdge(distance));
    }
  }
  return placements;
}

function placeAwayFromTrail(distance: number): Placement {
  const side = random() < 0.5 ? -1 : 1;
  const offset = side * (4 + random() * 28);
  const kind = random() < 0.45 ? 'pine' : 'round';
  return { kind, spot: besideTrail(distance, offset), size: 0.8 + random() * 0.7, turn: random() };
}

function placeAtTrailEdge(distance: number): Placement {
  const side = random() < 0.5 ? -1 : 1;
  const offset = side * (1.4 + random() * 1.2);
  const kind = random() < 0.6 ? 'bush' : 'rock';
  return { kind, spot: besideTrail(distance, offset), size: 0.5 + random() * 0.6, turn: random() };
}
