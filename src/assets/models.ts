import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';

export const SCENERY_MODELS = [
  'tree-default',
  'tree-oak',
  'tree-fat',
  'tree-detailed',
  'tree-pine-tall',
  'tree-pine-round',
  'tree-palm-tall',
  'tree-palm-bend',
  'bamboo',
  'bush-small',
  'bush-large',
  'bush-detailed',
  'grass',
  'grass-large',
  'flower-red',
  'flower-yellow',
  'flower-purple',
  'rock-small',
  'rock-flat',
  'rock-large',
  'stump',
  'log',
  'fence-simple',
  'pot-large',
  'wall',
  'wall-window',
  'wall-doorway',
  'column',
  'floor',
  'roof-flat',
] as const;

export type ModelName = (typeof SCENERY_MODELS)[number];

export interface ModelLibrary {
  /** A fresh copy of a model. Copies share geometry and materials, so they stay cheap. */
  copy: (name: ModelName) => THREE.Object3D;
  /** A copy scaled so it stands `metres` tall. */
  copyAtHeight: (name: ModelName, metres: number) => THREE.Object3D;
}

const loader = new GLTFLoader();

export function loadGltf(name: string): Promise<GLTF> {
  return loader.loadAsync(`${import.meta.env.BASE_URL}models/${name}.glb`);
}

export async function loadModelLibrary(): Promise<ModelLibrary> {
  const loaded = await Promise.all(SCENERY_MODELS.map(loadGltf));
  const templates = new Map(SCENERY_MODELS.map((name, index) => [name, loaded[index]?.scene]));
  const heights = new Map([...templates].map(([name, scene]) => [name, heightOf(scene)]));

  const copy = (name: ModelName): THREE.Object3D => {
    const template = templates.get(name);
    if (!template) {
      throw new Error(`Model not loaded: ${name}`);
    }
    return template.clone();
  };

  const copyAtHeight = (name: ModelName, metres: number): THREE.Object3D => {
    const model = copy(name);
    model.scale.setScalar(metres / (heights.get(name) ?? 1));
    return model;
  };

  return { copy, copyAtHeight };
}

function heightOf(object: THREE.Object3D | undefined): number {
  if (!object) {
    return 1;
  }
  const size = new THREE.Box3().setFromObject(object).getSize(new THREE.Vector3());
  return size.y || 1;
}
