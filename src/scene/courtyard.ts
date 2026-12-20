import * as THREE from 'three';
import type { ModelLibrary } from '../assets/models';
import { stops } from '../world/stops';
import { standBesideTrail } from './placing';

const FENCE_REACH = 9;
const PLANTER_DISTANCES = [200, 207, 225];

/** A low fence running out from both gate pillars, so the gate reads as the way in. */
export function buildGateFence(library: ModelLibrary): THREE.Group {
  const fence = new THREE.Group();
  for (const side of [-1, 1]) {
    for (let offset = 2.6; offset <= FENCE_REACH; offset += 1) {
      const piece = new THREE.Group();
      const rail = library.copyAtHeight('fence-simple', 0.9);
      rail.position.z = 0.4;
      piece.add(rail);
      standBesideTrail(piece, stops.gate.distance, side * offset);
      fence.add(piece);
    }
  }
  return fence;
}

/** Potted plants either side of the walk through the courtyard. */
export function buildPlanters(library: ModelLibrary): THREE.Group {
  const planters = new THREE.Group();
  for (const distance of PLANTER_DISTANCES) {
    for (const side of [-1, 1]) {
      const planter = new THREE.Group();
      const pot = library.copyAtHeight('pot-large', 0.45);
      const plant = library.copyAtHeight(side < 0 ? 'bush-detailed' : 'flower-red', 0.7);
      plant.position.y = 0.35;
      planter.add(pot, plant);
      standBesideTrail(planter, distance, side * 2.2);
      planters.add(planter);
    }
  }
  return planters;
}
