import * as THREE from 'three';
import type { Placement, PlantKind } from '../world/scatter';
import { palette } from '../palette';

const flat = (color: number): THREE.Material =>
  new THREE.MeshLambertMaterial({ color, flatShading: true });

const materials = {
  trunk: flat(palette.trunk),
  pine: flat(palette.pine),
  leaves: flat(palette.leaves),
  rock: flat(palette.rock),
};

/** Shared shapes: every tree reuses the same few geometries. */
const shapes = {
  roundTrunk: new THREE.CylinderGeometry(0.15, 0.22, 1.6, 6),
  roundTop: new THREE.IcosahedronGeometry(1.2, 0),
  pineTrunk: new THREE.CylinderGeometry(0.12, 0.18, 1, 6),
  pineTop: new THREE.ConeGeometry(1, 2.8, 7),
  bush: new THREE.IcosahedronGeometry(0.6, 0),
  rock: new THREE.DodecahedronGeometry(0.45, 0),
};

const builders: Record<PlantKind, () => THREE.Object3D> = {
  pine: buildPine,
  round: buildRoundTree,
  bush: buildBush,
  rock: buildRock,
};

export function createPlants(placements: Placement[]): THREE.Group {
  const plants = new THREE.Group();
  for (const { kind, spot, size, turn } of placements) {
    const plant = builders[kind]();
    plant.position.copy(spot);
    plant.scale.setScalar(size);
    plant.rotation.y = turn * Math.PI * 2;
    plants.add(plant);
  }
  return plants;
}

export function buildRoundTree(): THREE.Object3D {
  const tree = new THREE.Group();
  tree.add(placed(shapes.roundTrunk, materials.trunk, 0.8));
  tree.add(placed(shapes.roundTop, materials.leaves, 2.3));
  return tree;
}

function buildPine(): THREE.Object3D {
  const tree = new THREE.Group();
  tree.add(placed(shapes.pineTrunk, materials.trunk, 0.5));
  tree.add(placed(shapes.pineTop, materials.pine, 2.3));
  return tree;
}

function buildBush(): THREE.Object3D {
  return placed(shapes.bush, materials.leaves, 0.3);
}

function buildRock(): THREE.Object3D {
  return placed(shapes.rock, materials.rock, 0.15);
}

function placed(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  height: number,
): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = height;
  return mesh;
}
