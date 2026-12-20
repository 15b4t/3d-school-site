import * as THREE from 'three';
import type { ModelLibrary, ModelName } from '../assets/models';
import type { Placement, PlantKind } from '../world/scatter';

interface Look {
  models: ModelName[];
  /** Shortest and tallest, in metres. */
  heights: [number, number];
}

const looks: Record<PlantKind, Look> = {
  broadleaf: {
    models: ['tree-default', 'tree-oak', 'tree-fat', 'tree-detailed'],
    heights: [4.5, 7],
  },
  pine: { models: ['tree-pine-tall', 'tree-pine-round'], heights: [5, 8] },
  palm: { models: ['tree-palm-tall', 'tree-palm-bend'], heights: [5, 7.5] },
  bamboo: { models: ['bamboo'], heights: [3.5, 5.5] },
  bush: { models: ['bush-small', 'bush-large', 'bush-detailed'], heights: [0.6, 1.1] },
  grass: { models: ['grass', 'grass-large'], heights: [0.35, 0.6] },
  flower: { models: ['flower-red', 'flower-yellow', 'flower-purple'], heights: [0.3, 0.45] },
  rock: { models: ['rock-small', 'rock-large', 'rock-flat'], heights: [0.25, 0.7] },
};

export function createPlants(placements: Placement[], library: ModelLibrary): THREE.Group {
  const plants = new THREE.Group();
  for (const placement of placements) {
    plants.add(buildPlant(placement, library));
  }
  return plants;
}

function buildPlant(
  { kind, spot, variety, turn }: Placement,
  library: ModelLibrary,
): THREE.Object3D {
  const { models, heights } = looks[kind];
  const model = models[Math.floor(variety * models.length)] ?? 'bush-small';
  const height = THREE.MathUtils.lerp(heights[0], heights[1], variety);
  const plant = library.copyAtHeight(model, height);
  plant.position.copy(spot);
  plant.rotation.y = turn;
  return plant;
}
