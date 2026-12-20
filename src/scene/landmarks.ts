import * as THREE from 'three';
import { besideTrail, directionOnTrail } from '../world/trail';
import { stops } from '../world/stops';
import type { Fact } from '../content';
import { labelTexture } from './labels';
import type { ModelLibrary } from '../assets/models';
import { buildGate, buildSchoolBuilding } from './school';
import { buildPhotoLine } from './photoLine';
import { cssColor, palette } from '../palette';

const material = (color: number): THREE.Material =>
  new THREE.MeshLambertMaterial({ color, flatShading: true });

export function createSignposts(): THREE.Group {
  const signposts = new THREE.Group();
  for (const { fact, distance, offset } of stops.signposts) {
    const signpost = buildSignpost(fact);
    standBesideTrail(signpost, distance, offset);
    signposts.add(signpost);
  }
  return signposts;
}

export function createStoryTree(library: ModelLibrary): THREE.Group {
  const storyTree = new THREE.Group();
  const tree = library.copyAtHeight('tree-oak', 11);
  const page = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.7),
    new THREE.MeshLambertMaterial({
      map: labelTexture(['Our story'], { background: cssColor(palette.paper), height: 200 }),
    }),
  );
  page.position.set(0, 1.6, 0.75);
  page.rotation.z = -0.05;
  storyTree.add(tree, page);
  standBesideTrail(storyTree, stops.storyTree.distance, stops.storyTree.offset);
  return storyTree;
}

export function createSchoolGrounds(library: ModelLibrary): THREE.Group {
  const grounds = new THREE.Group();
  const gate = buildGate();
  standBesideTrail(gate, stops.gate.distance);
  const building = buildSchoolBuilding(library);
  standBesideTrail(building, stops.school.distance);
  const photoLine = buildPhotoLine();
  standBesideTrail(photoLine, stops.photoLine.distance);
  grounds.add(gate, building, photoLine);
  return grounds;
}

/** Puts a landmark on the ground beside the trail, turned to face anyone walking up. */
export function standBesideTrail(object: THREE.Object3D, distance: number, offset = 0): void {
  object.position.copy(besideTrail(distance, offset));
  const forward = directionOnTrail(distance);
  object.rotation.y = Math.atan2(-forward.x, -forward.z);
}

function buildSignpost(fact: Fact): THREE.Group {
  const signpost = new THREE.Group();
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), material(palette.trunk));
  post.position.y = 0.7;

  const lines = fact.detail ? [fact.title, fact.detail] : [fact.title];
  const face = new THREE.MeshLambertMaterial({ map: labelTexture(lines) });
  const edge = material(palette.wood);
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 0.08), [
    edge,
    edge,
    edge,
    edge,
    face,
    edge,
  ]);
  board.position.y = 1.55;

  signpost.add(post, board);
  return signpost;
}
