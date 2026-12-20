// Turns the raw asset packs in assets-raw/ into the small .glb files the site loads.
// Run with `npm run models` after adding or changing a pack.
import { copyFile, mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, resample } from '@gltf-transform/functions';

const RAW = 'assets-raw';
const OUT = 'public/models';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);

const characters = `${RAW}/characters/Universal Base Characters[Standard]`;
const animations = `${RAW}/animations/Universal Animation Library[Standard]/Unreal-Godot`;
const nature = `${RAW}/nature/Models/GLTF format`;
const building = `${RAW}/building/Models/GLB format`;

const naturePicks = {
  'tree-default': 'tree_default',
  'tree-oak': 'tree_oak',
  'tree-fat': 'tree_fat',
  'tree-detailed': 'tree_detailed',
  'tree-pine-tall': 'tree_pineTallA',
  'tree-pine-round': 'tree_pineRoundA',
  'tree-palm-tall': 'tree_palmTall',
  'tree-palm-bend': 'tree_palmBend',
  bamboo: 'crops_bambooStageB',
  'bush-small': 'plant_bushSmall',
  'bush-large': 'plant_bushLarge',
  'bush-detailed': 'plant_bushDetailed',
  grass: 'grass',
  'grass-large': 'grass_large',
  'flower-red': 'flower_redA',
  'flower-yellow': 'flower_yellowA',
  'flower-purple': 'flower_purpleA',
  'rock-small': 'stone_smallA',
  'rock-flat': 'stone_smallFlatA',
  'rock-large': 'stone_largeA',
  stump: 'stump_round',
  log: 'log',
  'fence-simple': 'fence_simple',
  'pot-large': 'pot_large',
};

const buildingPicks = {
  wall: 'wall',
  'wall-window': 'wall-window-square',
  'wall-doorway': 'wall-doorway-square',
  'wall-corner': 'wall-corner',
  column: 'column',
  floor: 'floor',
  'roof-flat': 'roof-flat-center',
  'stairs-short': 'stairs-closed-short',
};

await mkdir(OUT, { recursive: true });
await prepareGirl();
await prepareHair();
await prepareMoves();
await copyPicks(naturePicks, (name) => `${nature}/${name}.glb`);
await copyPicks(buildingPicks, (name) => `${building}/${name}.glb`);

async function prepareGirl() {
  const document = await io.read(await characterWithoutTextures());
  await document.transform(prune(), dedup());
  await io.write(`${OUT}/girl.glb`, document);
}

/** We drop textures anyway, so strip them from a copy: one of them is missing from the pack. */
async function characterWithoutTextures() {
  const folder = `${characters}/Base Characters/Godot - UE`;
  const temp = await mkdtemp(join(tmpdir(), 'girl-'));
  const gltf = JSON.parse(await readFile(`${folder}/Superhero_Female_FullBody.gltf`, 'utf8'));
  delete gltf.images;
  delete gltf.textures;
  delete gltf.samplers;
  gltf.materials = gltf.materials.map(({ name }) => ({ name }));
  await writeFile(join(temp, 'girl.gltf'), JSON.stringify(gltf));
  await copyFile(
    `${folder}/Superhero_Female_FullBody.bin`,
    join(temp, 'Superhero_Female_FullBody.bin'),
  );
  return join(temp, 'girl.gltf');
}

async function prepareHair() {
  const document = await io.read(
    `${characters}/Hairstyles/Rigged to Head Bone/glTF (Godot -Unreal)/Hair_Buns.gltf`,
  );
  dropTextures(document);
  await document.transform(prune(), dedup());
  await io.write(`${OUT}/girl-hair.glb`, document);
}

/** Keeps only the walk and idle clips, without the mannequin they came with. */
async function prepareMoves() {
  const document = await io.read(`${animations}/UAL1_Standard.glb`);
  const root = document.getRoot();
  for (const animation of root.listAnimations()) {
    if (!['Walk_Loop', 'Idle_Loop'].includes(animation.getName())) {
      disposeAnimation(animation);
    }
  }
  for (const mesh of root.listMeshes()) {
    mesh.dispose();
  }
  await document.transform(prune({ keepLeaves: true }), dedup(), resample());
  await io.write(`${OUT}/girl-moves.glb`, document);
}

/** Its samplers must go too, or prune keeps their keyframe data. */
function disposeAnimation(animation) {
  for (const sampler of animation.listSamplers()) {
    sampler.dispose();
  }
  animation.dispose();
}

/** Flat colours suit the low-poly scenery better than the pack's photo textures. */
function dropTextures(document) {
  for (const material of document.getRoot().listMaterials()) {
    material
      .setBaseColorTexture(null)
      .setNormalTexture(null)
      .setMetallicRoughnessTexture(null)
      .setOcclusionTexture(null)
      .setEmissiveTexture(null);
  }
}

async function copyPicks(picks, sourcePath) {
  for (const [name, source] of Object.entries(picks)) {
    const document = await io.read(sourcePath(source));
    await io.write(`${OUT}/${name}.glb`, document);
  }
}
