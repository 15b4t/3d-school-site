import './style.css';
import { createStage } from './scene/stage';
import { createTerrain } from './scene/terrain';
import { createTrail } from './scene/trail';
import { createPlants } from './scene/plants';
import { createGirl } from './scene/girl';
import { createSchoolGrounds, createSignposts, createStoryTree } from './scene/landmarks';
import { scatterAlongTrail } from './world/scatter';
import { cameraPose, distanceAt, walkerPose } from './walk/journey';
import { followScroll } from './walk/scroll';
import { mountCards } from './ui/cards';

const stage = createStage(document.body);
const girl = createGirl();
stage.scene.add(createTerrain(), createTrail(), createPlants(scatterAlongTrail()), girl.model);

/** Signs are drawn with web fonts, so they wait for the fonts to arrive. */
void waitForFonts().then(() => {
  stage.scene.add(createSignposts(), createStoryTree(), createSchoolGrounds());
});

const cards = mountCards(document.body);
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

  cards.showFor(distance);
});

async function waitForFonts(): Promise<void> {
  await Promise.allSettled([
    document.fonts.load("700 40px 'Atma'"),
    document.fonts.load("600 40px 'Hind Siliguri'"),
  ]);
}
