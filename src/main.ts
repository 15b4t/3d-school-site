import './style.css';
import { createStage } from './scene/stage';
import { createTerrain } from './scene/terrain';
import { createTrail } from './scene/trail';
import { createPlants } from './scene/plants';
import { createGirl } from './scene/girl';
import { scatterAlongTrail } from './world/scatter';
import { cameraPose, distanceAt, walkerPose } from './walk/journey';
import { followScroll } from './walk/scroll';

const stage = createStage(document.body);
const girl = createGirl();
stage.scene.add(createTerrain(), createTrail(), createPlants(scatterAlongTrail()), girl.model);

const scroll = followScroll(document.getElementById('scroll-track') ?? document.body);

stage.onFrame(() => {
  const distance = distanceAt(scroll.current());

  const walker = walkerPose(distance);
  girl.model.position.copy(walker.position);
  girl.model.rotation.y = walker.heading;
  girl.walk(distance);

  const view = cameraPose(distance);
  stage.camera.position.copy(view.position);
  stage.camera.lookAt(view.target);
});
