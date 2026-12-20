import * as THREE from 'three';
import { loadGltf } from '../assets/models';
import { dressInUniform } from './uniform';
import { palette } from '../palette';

export interface Girl {
  model: THREE.Group;
  /** Walks her legs to match how far she has come, and idles when the scrolling stops. */
  update: (metresWalked: number, seconds: number) => void;
}

const SOURCE_HEIGHT = 1.77;
const HEIGHT = 1.35;
const METRES_PER_WALK_CYCLE = 1.1;
const WALKING_SPEED = 0.8;

type Bones = Map<string, THREE.Bone>;

export async function createGirl(): Promise<Girl> {
  const [body, hair, moves] = await Promise.all([
    loadGltf('girl'),
    loadGltf('girl-hair'),
    loadGltf('girl-moves'),
  ]);

  const character = body.scene;
  dressInUniform(character);
  const bones = bonesByName(character);
  wearHair(character, hair.scene, bones);
  wearAccessories(character, bones);
  character.scale.setScalar(HEIGHT / SOURCE_HEIGHT);

  const model = new THREE.Group();
  model.add(character);
  return { model, update: createGait(character, moves.animations) };
}

function bonesByName(character: THREE.Object3D): Bones {
  let skeleton: THREE.Skeleton | undefined;
  character.traverse((part) => {
    if (part instanceof THREE.SkinnedMesh) {
      skeleton = part.skeleton;
    }
  });
  return new Map(skeleton?.bones.map((bone) => [bone.name, bone]));
}

/** The hair comes with its own copy of the skeleton; hand it her bones instead. */
function wearHair(character: THREE.Object3D, hairScene: THREE.Object3D, bones: Bones): void {
  hairScene.traverse((part) => {
    if (part instanceof THREE.SkinnedMesh) {
      const herBones = part.skeleton.bones.map((bone) => bones.get(bone.name) ?? bone);
      part.bind(new THREE.Skeleton(herBones, part.skeleton.boneInverses), part.bindMatrix);
      part.material = new THREE.MeshLambertMaterial({ color: palette.hair });
    }
  });
  character.add(hairScene);
}

/**
 * Skirt, backpack and ribbons are placed in her rest pose, then handed to a bone so they
 * move with her.
 */
function wearAccessories(character: THREE.Object3D, bones: Bones): void {
  character.updateMatrixWorld(true);
  attachTo(bones.get('pelvis'), buildSkirt());
  attachTo(bones.get('spine_03'), buildBackpack());
  for (const side of [-1, 1]) {
    attachTo(bones.get('Head'), buildRibbon(side));
  }
}

function attachTo(bone: THREE.Bone | undefined, accessory: THREE.Object3D): void {
  bone?.attach(accessory);
}

const flat = (color: number): THREE.Material =>
  new THREE.MeshLambertMaterial({ color, flatShading: true });

function buildSkirt(): THREE.Mesh {
  const skirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.3, 0.3, 14, 1, true),
    new THREE.MeshLambertMaterial({ color: palette.skirt, side: THREE.DoubleSide }),
  );
  skirt.position.y = 0.88;
  return skirt;
}

function buildBackpack(): THREE.Mesh {
  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.16), flat(palette.backpack));
  backpack.position.set(0, 1.25, -0.24);
  return backpack;
}

function buildRibbon(side: number): THREE.Mesh {
  const ribbon = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.015, 6, 12), flat(palette.ribbon));
  ribbon.position.set(side * 0.11, 1.73, -0.03);
  ribbon.rotation.y = Math.PI / 2;
  return ribbon;
}

/** Walking keeps pace with the scroll; idling plays on its own clock. */
function createGait(character: THREE.Object3D, clips: THREE.AnimationClip[]): Girl['update'] {
  const mixer = new THREE.AnimationMixer(character);
  const walkClip = clipNamed(clips, 'Walk_Loop');
  const idleClip = clipNamed(clips, 'Idle_Loop');
  const walk = mixer.clipAction(walkClip).play();
  const idle = mixer.clipAction(idleClip).play();
  walk.timeScale = 0;

  let lastMetres = 0;
  let walking = 0;

  return (metresWalked, seconds) => {
    const speed = seconds > 0 ? Math.abs(metresWalked - lastMetres) / seconds : 0;
    lastMetres = metresWalked;
    walking = THREE.MathUtils.damp(walking, Math.min(1, speed / WALKING_SPEED), 6, seconds);

    walk.time = ((metresWalked / METRES_PER_WALK_CYCLE) % 1) * walkClip.duration;
    walk.setEffectiveWeight(walking);
    idle.setEffectiveWeight(1 - walking);
    mixer.update(seconds);
  };
}

function clipNamed(clips: THREE.AnimationClip[], name: string): THREE.AnimationClip {
  const clip = THREE.AnimationClip.findByName(clips, name);
  if (!clip) {
    throw new Error(`Animation missing: ${name}`);
  }
  return clip;
}
