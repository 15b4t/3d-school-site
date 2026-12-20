import './style.css';
import { createStage } from './scene/stage';
import { createTerrain } from './scene/terrain';
import { createTrail } from './scene/trail';

const stage = createStage(document.body);
stage.scene.add(createTerrain(), createTrail());
stage.camera.position.set(0, 3, 6);
stage.camera.lookAt(0, 6, -20);
stage.onFrame(() => undefined);
