import * as THREE from 'three';
import { palette } from '../palette';

/**
 * The base character comes undressed, so the uniform is painted on by height and width
 * in her rest pose (T-pose, 1.77 m tall, arms along x).
 */
const paintByRegion = /* glsl */ `
  varying vec3 vRestPosition;
  uniform vec3 uSkin;
  uniform vec3 uShirt;
  uniform vec3 uSkirt;
  uniform vec3 uShoe;

  vec3 uniformColour(vec3 rest) {
    float height = rest.y;
    float side = abs(rest.x);
    if (height < 0.07) return uShoe;
    if (height < 0.2) return uShirt;
    if (side < 0.2 && height > 0.98 && height < 1.48) return uShirt;
    if (side >= 0.2 && side < 0.42 && height > 1.28) return uShirt;
    if (side < 0.25 && height > 0.78 && height <= 0.98) return uSkirt;
    return uSkin;
  }
`;

export function dressInUniform(character: THREE.Object3D): void {
  character.traverse((part) => {
    if (!(part instanceof THREE.Mesh)) {
      return;
    }
    if (part.name.startsWith('Superhero')) {
      part.material = uniformMaterial();
    } else {
      part.material = new THREE.MeshLambertMaterial({ color: palette.hair });
    }
  });
}

function uniformMaterial(): THREE.Material {
  const material = new THREE.MeshLambertMaterial();
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      uSkin: { value: new THREE.Color(palette.skin) },
      uShirt: { value: new THREE.Color(palette.shirt) },
      uSkirt: { value: new THREE.Color(palette.skirt) },
      uShoe: { value: new THREE.Color(palette.ink) },
    });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRestPosition;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRestPosition = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${paintByRegion}`)
      .replace(
        'vec4 diffuseColor = vec4( diffuse, opacity );',
        'vec4 diffuseColor = vec4( uniformColour(vRestPosition), opacity );',
      );
  };
  return material;
}
