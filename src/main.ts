import './style.css';
import { createStage } from './scene/stage';
import { createTerrain } from './scene/terrain';

const stage = createStage(document.body);
stage.scene.add(createTerrain());
stage.camera.position.set(0, 3, 6);
stage.camera.lookAt(0, 6, -20);
stage.onFrame(() => undefined);
