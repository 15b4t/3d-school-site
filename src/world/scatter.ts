import type * as THREE from 'three';
import { besideTrail } from './trail';
import { seededRandom } from './maths';
import { SUMMIT_DISTANCE } from './mountain';

export type PlantKind =
  'broadleaf' | 'pine' | 'palm' | 'bamboo' | 'bush' | 'grass' | 'flower' | 'rock';

export interface Placement {
  kind: PlantKind;
  spot: THREE.Vector3;
  /** 0 to 1: picks a variant and a size within the kind's range. */
  variety: number;
  turn: number;
}

/** Hill forest in Khagrachari: mostly broadleaf, with palms and bamboo mixed in. */
const FOREST_MIX: [PlantKind, number][] = [
  ['broadleaf', 0.45],
  ['palm', 0.2],
  ['bamboo', 0.2],
  ['pine', 0.15],
];

const TRAIL_EDGE_MIX: [PlantKind, number][] = [
  ['grass', 0.35],
  ['bush', 0.3],
  ['flower', 0.2],
  ['rock', 0.15],
];

const random = seededRandom(7);

export function scatterAlongTrail(): Placement[] {
  const placements: Placement[] = [];
  for (let distance = 2; distance < SUMMIT_DISTANCE - 4; distance += 1.4) {
    placements.push(place(FOREST_MIX, distance, 4, 30));
    placements.push(place(TRAIL_EDGE_MIX, distance, 1.3, 2.6));
  }
  return placements;
}

function place(
  mix: [PlantKind, number][],
  distance: number,
  nearest: number,
  farthest: number,
): Placement {
  const side = random() < 0.5 ? -1 : 1;
  const offset = side * (nearest + random() * (farthest - nearest));
  return {
    kind: pickFrom(mix),
    spot: besideTrail(distance + random(), offset),
    variety: random(),
    turn: random() * Math.PI * 2,
  };
}

function pickFrom(mix: [PlantKind, number][]): PlantKind {
  let roll = random();
  for (const [kind, share] of mix) {
    roll -= share;
    if (roll <= 0) {
      return kind;
    }
  }
  return mix[0]?.[0] ?? 'bush';
}
