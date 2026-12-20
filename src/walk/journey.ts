import * as THREE from 'three';
import { directionOnTrail, pointOnTrail } from '../world/trail';

/** Where the walk ends: in the courtyard, facing the photo line. */
export const JOURNEY_END_DISTANCE = 212;
/** Starts a few steps up the trail so the camera has room behind her. */
const JOURNEY_START_DISTANCE = 6;

const CAMERA_BEHIND = 4.2;
const CAMERA_ABOVE = 2.1;
const LOOK_AHEAD = 6;
const LOOK_ABOVE = 1.1;

export interface WalkerPose {
  position: THREE.Vector3;
  heading: number;
}

export interface CameraPose {
  position: THREE.Vector3;
  target: THREE.Vector3;
}

export function distanceAt(progress: number): number {
  return JOURNEY_START_DISTANCE + progress * (JOURNEY_END_DISTANCE - JOURNEY_START_DISTANCE);
}

export function walkerPose(distance: number): WalkerPose {
  const forward = directionOnTrail(distance);
  return { position: pointOnTrail(distance), heading: Math.atan2(forward.x, forward.z) };
}

/** Third-person camera: a little behind and above her, looking up the trail. */
export function cameraPose(distance: number): CameraPose {
  const position = pointOnTrail(distance - CAMERA_BEHIND);
  position.y = Math.max(position.y, pointOnTrail(distance).y) + CAMERA_ABOVE;
  const target = pointOnTrail(distance + LOOK_AHEAD);
  target.y += LOOK_ABOVE;
  return { position, target };
}
