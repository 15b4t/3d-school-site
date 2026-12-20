import './style.css';
import { createStage } from './scene/stage';

const stage = createStage(document.body);
stage.camera.position.set(0, 2, 6);
stage.onFrame(() => undefined);
