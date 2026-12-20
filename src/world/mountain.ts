import { smoothstep } from './maths';

/** Distances are measured uphill along the trail, in metres. The trail runs toward -z. */
export const SUMMIT_DISTANCE = 190;
export const WORLD_END_DISTANCE = 245;
const SUMMIT_HEIGHT = 45;

export function trailCentreX(distance: number): number {
  const winding = 6 * Math.sin(distance * 0.045);
  const straightensAtTop = 1 - smoothstep(165, SUMMIT_DISTANCE, distance);
  return winding * straightensAtTop;
}

export function heightAt(x: number, z: number): number {
  const distance = -z;
  const offTrail = Math.abs(x - trailCentreX(distance));
  return climb(distance) + bumps(x, z, offTrail, distance) + valleyWalls(x);
}

function climb(distance: number): number {
  return SUMMIT_HEIGHT * smoothstep(-10, SUMMIT_DISTANCE, distance);
}

function bumps(x: number, z: number, offTrail: number, distance: number): number {
  const keepTrailFlat = smoothstep(1.5, 7, offTrail);
  const keepSchoolGroundFlat = 1 - smoothstep(178, SUMMIT_DISTANCE, distance);
  const shape = 1.4 * Math.sin(x * 0.15) * Math.cos(z * 0.11) + 0.7 * Math.sin(x * 0.37 + z * 0.23);
  return shape * keepTrailFlat * keepSchoolGroundFlat;
}

function valleyWalls(x: number): number {
  const beyondEdge = Math.max(0, Math.abs(x) - 35);
  return 0.025 * beyondEdge * beyondEdge;
}
