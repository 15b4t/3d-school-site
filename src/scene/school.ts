import * as THREE from 'three';
import { school } from '../content';
import { labelTexture } from './labels';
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

export function buildSchoolBuilding(): THREE.Group {
  const building = new THREE.Group();
  const walls = box(11, 3, 5, palette.wall);
  walls.position.y = 1.5;
  building.add(walls, buildTinRoof(), buildVerandah(), buildFlag(), ...buildFrontOpenings());
  return building;
}

function buildTinRoof(): THREE.Mesh {
  const roof = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 3.4, 12, 3),
    material(palette.tinRoof),
  );
  roof.rotation.z = Math.PI / 2;
  roof.scale.set(1, 1, 0.55);
  roof.position.y = 3.9;
  return roof;
}

function buildVerandah(): THREE.Group {
  const verandah = new THREE.Group();
  const floor = box(11, 0.25, 1.8, palette.rock);
  floor.position.set(0, 0.12, 3.4);
  verandah.add(floor);
  for (let x = -5; x <= 5; x += 2.5) {
    const pillar = box(0.2, 2.8, 0.2, palette.wall);
    pillar.position.set(x, 1.5, 4.1);
    verandah.add(pillar);
  }
  return verandah;
}

function buildFrontOpenings(): THREE.Mesh[] {
  const door = box(1.1, 2, 0.05, palette.trunk);
  door.position.set(0, 1, 2.53);
  const windows = [-3.6, -1.9, 1.9, 3.6].map((x) => {
    const window = box(1, 0.9, 0.05, palette.skirt);
    window.position.set(x, 1.7, 2.53);
    return window;
  });
  return [door, ...windows];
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
  flag.position.set(-7.5, 0, 4);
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
