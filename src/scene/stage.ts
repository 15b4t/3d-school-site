import * as THREE from 'three';
import { palette } from '../palette';

export interface Stage {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  onFrame: (draw: () => void) => void;
}

export function createStage(container: HTMLElement): Stage {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(palette.sky);
  scene.fog = new THREE.Fog(palette.sky, 40, 140);
  addDaylight(scene);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
  fitToWindow(renderer, camera);
  window.addEventListener('resize', () => {
    fitToWindow(renderer, camera);
  });

  const onFrame = (draw: () => void): void => {
    renderer.setAnimationLoop(() => {
      draw();
      renderer.render(scene, camera);
    });
  };

  return { scene, camera, onFrame };
}

function addDaylight(scene: THREE.Scene): void {
  scene.add(new THREE.HemisphereLight(0xffffff, palette.grassHigh, 1.6));
  const sun = new THREE.DirectionalLight(0xfff4e0, 1.8);
  sun.position.set(30, 60, 20);
  scene.add(sun);
}

function fitToWindow(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera): void {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}
