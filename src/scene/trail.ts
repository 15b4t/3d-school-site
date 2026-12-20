import * as THREE from 'three';
import { besideTrail } from '../world/trail';
import { WORLD_END_DISTANCE } from '../world/mountain';
import { palette } from '../palette';

const HALF_WIDTH = 0.8;
const LIFT = 0.12;

export function createTrail(): THREE.Mesh {
  const vertices: number[] = [];
  for (let distance = 0; distance <= WORLD_END_DISTANCE - 8; distance += 0.5) {
    const width = HALF_WIDTH + 0.15 * Math.sin(distance * 1.3);
    for (const edge of [besideTrail(distance, -width), besideTrail(distance, width)]) {
      vertices.push(edge.x, edge.y + LIFT, edge.z);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(stripIndices(vertices.length / 6));
  geometry.computeVertexNormals();

  return new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color: palette.dirt }));
}

function stripIndices(rows: number): number[] {
  const indices: number[] = [];
  for (let row = 0; row < rows - 1; row++) {
    const left = row * 2;
    indices.push(left, left + 1, left + 2, left + 1, left + 3, left + 2);
  }
  return indices;
}
