import * as THREE from 'three';
import { school } from '../content';
import { labelTexture } from './labels';
import type { ModelLibrary, ModelName } from '../assets/models';
import { cssColor, palette } from '../palette';

const material = (color: number): THREE.Material =>
  new THREE.MeshLambertMaterial({ color, flatShading: true });

function box(width: number, height: number, depth: number, color: number): THREE.Mesh {
  return new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material(color));
}

export function buildGate(): THREE.Group {
  const gate = new THREE.Group();
  for (const side of [-1, 1]) {
    const pillar = box(0.45, 3, 0.45, palette.wall);
    pillar.position.set(side * 1.8, 1.5, 0);
    gate.add(pillar);
  }

  const arch = new THREE.Mesh(
    new THREE.TorusGeometry(1.8, 0.1, 6, 24, Math.PI),
    material(palette.wall),
  );
  arch.position.y = 3;

  const board = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 0.55),
    new THREE.MeshLambertMaterial({
      map: labelTexture([school.welcome], { background: '#ffe680', height: 110 }),
    }),
  );
  board.position.set(0, 3.55, 0.05);

  gate.add(arch, board);
  return gate;
}

/** Kit pieces are 2 m wide and 2.4 m tall; the school is 5 pieces wide and 3 deep. */
const WALL_HEIGHT = 2.4;
const FRONT_Z = 3;
const BACK_Z = -3;
const SIDE_X = 5;
const VERANDAH_EDGE_Z = 4.8;
/** A little bigger than real, so the school still reads from across the courtyard. */
const LARGER_THAN_LIFE = 1.3;
const FRONT: ModelName[] = [
  'wall-window',
  'wall-window',
  'wall-doorway',
  'wall-window',
  'wall-window',
];
const ACROSS = [-4, -2, 0, 2, 4];
const DEEP = [-2, 0, 2];
const WITH_VERANDAH = [-2, 0, 2, 4];

export function buildSchoolBuilding(library: ModelLibrary): THREE.Group {
  const building = new THREE.Group();
  const place = (name: ModelName, x: number, y: number, z: number, turned = false): void => {
    const piece = library.copy(name);
    piece.position.set(x, y, z);
    piece.rotation.y = turned ? Math.PI / 2 : 0;
    building.add(piece);
  };

  FRONT.forEach((name, index) => {
    place(name, ACROSS[index] ?? 0, 0, FRONT_Z, true);
  });
  for (const x of ACROSS) {
    place('wall', x, 0, BACK_Z, true);
  }
  for (const z of DEEP) {
    place('wall-window', -SIDE_X, 0, z);
    place('wall-window', SIDE_X, 0, z);
  }
  for (const x of ACROSS) {
    for (const z of WITH_VERANDAH) {
      place('floor', x, 0, z);
      place('roof-flat', x, WALL_HEIGHT, z);
    }
  }
  for (const x of [-4.5, -1.5, 1.5, 4.5]) {
    place('column', x, 0, VERANDAH_EDGE_Z);
  }

  building.add(buildFlag());
  building.scale.setScalar(LARGER_THAN_LIFE);
  return building;
}

function buildFlag(): THREE.Group {
  const flag = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 6, 6), material(palette.rock));
  pole.position.y = 3;
  const cloth = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.9),
    new THREE.MeshLambertMaterial({ map: bangladeshFlagTexture(), side: THREE.DoubleSide }),
  );
  cloth.position.set(0.78, 5.5, 0);
  flag.add(pole, cloth);
  flag.position.set(-SIDE_X - 2.5, 0, VERANDAH_EDGE_Z + 1.5);
  return flag;
}

function bangladeshFlagTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 200;
  canvas.height = 120;
  const context = canvas.getContext('2d');
  if (context) {
    context.fillStyle = cssColor(palette.flagGreen);
    context.fillRect(0, 0, 200, 120);
    context.fillStyle = cssColor(palette.flagRed);
    context.beginPath();
    context.arc(90, 60, 40, 0, Math.PI * 2);
    context.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
