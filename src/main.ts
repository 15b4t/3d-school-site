import './style.css';
import { createStage } from './scene/stage';
import { createTerrain } from './scene/terrain';
import { createTrail } from './scene/trail';
import { createPlants } from './scene/plants';
import { createGirl } from './scene/girl';
import { createSchoolGrounds, createSignposts, createStoryTree } from './scene/landmarks';
import { loadModelLibrary } from './assets/models';
import { scatterAlongTrail } from './world/scatter';
import { cameraPose, distanceAt, walkerPose } from './walk/journey';
import { followScroll } from './walk/scroll';
import { mountCards } from './ui/cards';

const stage = createStage(document.body);
const cards = mountCards(document.body);
const scroll = followScroll(document.getElementById('scroll-track') ?? document.body);
const girl = createGirl();
stage.scene.add(createTerrain(), createTrail(), girl.model);
void furnishMountain();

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

/** Models and the fonts the signs are drawn in arrive over the network, so they come in after. */
async function furnishMountain(): Promise<void> {
  const [library] = await Promise.all([loadModelLibrary(), waitForFonts()]);
  stage.scene.add(
    createPlants(scatterAlongTrail(), library),
    createSignposts(),
    createStoryTree(library),
    createSchoolGrounds(),
  );
}

async function waitForFonts(): Promise<void> {
  await Promise.allSettled([
    document.fonts.load("700 40px 'Atma'"),
    document.fonts.load("600 40px 'Baloo Da 2'"),
  ]);
}
