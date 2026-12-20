import * as THREE from 'three';
import { school } from '../content';
import { labelTexture } from './labels';
import { cssColor, palette } from '../palette';

const HALF_SPAN = 3;
const POLE_HEIGHT = 2.6;
const SAG = 0.7;

/** Photos pegged on a line across the courtyard, like washing. */
export function buildPhotoLine(): THREE.Group {
  const line = new THREE.Group();
  const rope = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-HALF_SPAN, POLE_HEIGHT, 0),
    new THREE.Vector3(0, POLE_HEIGHT - SAG * 2, 0),
    new THREE.Vector3(HALF_SPAN, POLE_HEIGHT, 0),
  );

  line.add(buildPole(-HALF_SPAN), buildPole(HALF_SPAN), buildRope(rope));
  school.photos.forEach((caption, index) => {
    const along = (index + 1) / (school.photos.length + 1);
    line.add(buildPhoto(caption, rope.getPoint(along), index));
  });
  return line;
}

function buildPole(x: number): THREE.Mesh {
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, POLE_HEIGHT, 6),
    new THREE.MeshLambertMaterial({ color: palette.trunk }),
  );
  pole.position.set(x, POLE_HEIGHT / 2, 0);
  return pole;
}

function buildRope(path: THREE.Curve<THREE.Vector3>): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.TubeGeometry(path, 24, 0.015, 4),
    new THREE.MeshLambertMaterial({ color: palette.ink }),
  );
}

/** Stand-in photo: a white frame with its caption until real photos arrive. */
function buildPhoto(caption: string, peg: THREE.Vector3, index: number): THREE.Mesh {
  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 0.8),
    new THREE.MeshLambertMaterial({
      map: labelTexture([caption, 'photo coming'], {
        background: cssColor(palette.paper),
        width: 320,
        height: 256,
      }),
      side: THREE.DoubleSide,
    }),
  );
  photo.position.copy(peg).add(new THREE.Vector3(0, -0.42, 0));
  photo.rotation.z = Math.sin(index * 1.9) * 0.06;
  return photo;
}
