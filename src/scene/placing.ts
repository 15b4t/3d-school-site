import type * as THREE from 'three';
import { besideTrail, directionOnTrail } from '../world/trail';

/** Puts a landmark on the ground beside the trail, turned to face anyone walking up. */
export function standBesideTrail(object: THREE.Object3D, distance: number, offset = 0): void {
  object.position.copy(besideTrail(distance, offset));
  const forward = directionOnTrail(distance);
  object.rotation.y = Math.atan2(-forward.x, -forward.z);
}
