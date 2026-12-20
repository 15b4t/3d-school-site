import * as THREE from 'three';
import { palette } from '../palette';

export interface Girl {
  model: THREE.Group;
  /** Poses her mid-stride for how far she has walked. */
  walk: (metresWalked: number) => void;
}

const STEPS_PER_METRE = 2.6;
const material = (color: number): THREE.Material => new THREE.MeshLambertMaterial({ color });

export function createGirl(): Girl {
  const model = new THREE.Group();
  const body = new THREE.Group();
  model.add(body);

  const legs = [
    buildLimb(-0.08, 0.6, 0.55, palette.skin),
    buildLimb(0.08, 0.6, 0.55, palette.skin),
  ];
  const arms = [
    buildLimb(-0.21, 1.17, 0.42, palette.skin),
    buildLimb(0.21, 1.17, 0.42, palette.skin),
  ];
  const ponytails = [buildPonytail(-1), buildPonytail(1)];
  body.add(...legs, ...arms, ...ponytails, buildDress(), buildHead(), buildBackpack());

  const walk = (metresWalked: number): void => {
    const phase = metresWalked * STEPS_PER_METRE;
    swingOpposite(legs, Math.sin(phase) * 0.5);
    swingOpposite(arms, -Math.sin(phase) * 0.4);
    body.position.y = Math.abs(Math.sin(phase)) * 0.03;
    for (const ponytail of ponytails) {
      ponytail.rotation.z = Math.sin(phase - 0.6) * 0.15;
    }
  };

  return { model, walk };
}

function swingOpposite([left, right]: THREE.Object3D[], angle: number): void {
  if (left && right) {
    left.rotation.x = angle;
    right.rotation.x = -angle;
  }
}

/** A limb hangs from a pivot at the hip or shoulder, so rotating the pivot swings it. */
function buildLimb(x: number, pivotHeight: number, length: number, color: number): THREE.Group {
  const pivot = new THREE.Group();
  pivot.position.set(x, pivotHeight, 0);
  const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, length, 6), material(color));
  limb.position.y = -length / 2;
  pivot.add(limb);
  return pivot;
}

function buildDress(): THREE.Group {
  const dress = new THREE.Group();
  const skirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.28, 0.32, 10),
    material(palette.skirt),
  );
  skirt.position.y = 0.72;
  const shirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.16, 0.36, 10),
    material(palette.shirt),
  );
  shirt.position.y = 1.04;
  dress.add(skirt, shirt);
  return dress;
}

function buildHead(): THREE.Group {
  const head = new THREE.Group();
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), material(palette.skin));
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), material(palette.hair));
  hair.position.set(0, 0.02, -0.03);
  head.add(face, hair);
  head.position.y = 1.38;
  return head;
}

function buildPonytail(side: -1 | 1): THREE.Group {
  const pivot = new THREE.Group();
  pivot.position.set(side * 0.15, 1.45, -0.06);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 6), material(palette.hair));
  tail.rotation.x = Math.PI;
  tail.position.y = -0.15;
  const ribbon = new THREE.Mesh(
    new THREE.TorusGeometry(0.04, 0.018, 6, 10),
    material(palette.ribbon),
  );
  pivot.add(tail, ribbon);
  return pivot;
}

function buildBackpack(): THREE.Mesh {
  const backpack = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.34, 0.14),
    material(palette.backpack),
  );
  backpack.position.set(0, 1.0, -0.21);
  return backpack;
}
