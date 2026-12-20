import * as THREE from 'three';
import { heightAt, trailCentreX, WORLD_END_DISTANCE } from './mountain';

const curve = buildTrailCurve();

function buildTrailCurve(): THREE.CatmullRomCurve3 {
  const points: THREE.Vector3[] = [];
  for (let distance = 0; distance <= WORLD_END_DISTANCE; distance += 2) {
    const x = trailCentreX(distance);
    const z = -distance;
    points.push(new THREE.Vector3(x, heightAt(x, z), z));
  }
  return new THREE.CatmullRomCurve3(points);
}

/** Walking distance along the trail is close enough to uphill distance for placing things. */
function toCurveFraction(distance: number): number {
  return THREE.MathUtils.clamp(distance / WORLD_END_DISTANCE, 0, 1);
}

export function pointOnTrail(distance: number): THREE.Vector3 {
  return curve.getPointAt(toCurveFraction(distance));
}

export function directionOnTrail(distance: number): THREE.Vector3 {
  return curve.getTangentAt(toCurveFraction(distance));
}

export function sidewaysOnTrail(distance: number): THREE.Vector3 {
  const forward = directionOnTrail(distance);
  return new THREE.Vector3(-forward.z, 0, forward.x).normalize();
}

/** Spot beside the trail, `offset` metres to the right (negative: left), on the ground. */
export function besideTrail(distance: number, offset: number): THREE.Vector3 {
  const spot = pointOnTrail(distance).addScaledVector(sidewaysOnTrail(distance), offset);
  spot.y = heightAt(spot.x, spot.z);
  return spot;
}
