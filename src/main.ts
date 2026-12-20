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
stage.scene.add(createTerrain(), createTrail());
void furnishMountain();
const girl = await createGirl();
stage.scene.add(girl.model);

stage.onFrame((seconds) => {
  const distance = distanceAt(scroll.current());

  const walker = walkerPose(distance);
  girl.model.position.copy(walker.position);
  girl.model.rotation.y = walker.heading;
  girl.update(distance, seconds);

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
    createSchoolGrounds(library),
  );
}

async function waitForFonts(): Promise<void> {
  await Promise.allSettled([
    document.fonts.load("700 40px 'Atma'"),
    document.fonts.load("600 40px 'Baloo Da 2'"),
  ]);
}
