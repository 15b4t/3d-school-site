import * as THREE from 'three';
import { heightAt, WORLD_END_DISTANCE } from '../world/mountain';
import { palette } from '../palette';

const WIDTH = 180;
const DEPTH = WORLD_END_DISTANCE + 30;

export function createTerrain(): THREE.Mesh {
  const geometry = new THREE.PlaneGeometry(WIDTH, DEPTH, 120, 180);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0, -DEPTH / 2 + 20);
  shapeToMountain(geometry);
  geometry.computeVertexNormals();

  const material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  return new THREE.Mesh(geometry, material);
}

function shapeToMountain(geometry: THREE.BufferGeometry): void {
  const positions = geometry.getAttribute('position');
  const colors = new Float32Array(positions.count * 3);
  const low = new THREE.Color(palette.grassLow);
  const high = new THREE.Color(palette.grassHigh);
  const shade = new THREE.Color();

  for (let i = 0; i < positions.count; i++) {
    const height = heightAt(positions.getX(i), positions.getZ(i));
    positions.setY(i, height);
    shade.lerpColors(low, high, (Math.sin(i * 12.9898) + 1) / 2).toArray(colors, i * 3);
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}
