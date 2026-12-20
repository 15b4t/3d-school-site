import { school } from '../content';

/** Where each landmark sits, by distance up the trail and metres to its side. */
export const stops = {
  signposts: school.facts.map((fact, index) => ({
    fact,
    distance: 30 + index * 25,
    offset: index % 2 === 0 ? -2.4 : 2.4,
  })),
  storyTree: { distance: 132, offset: -3.8 },
  gate: { distance: 192 },
  photoLine: { distance: 220 },
  school: { distance: 236 },
};

/** Stretches of the walk where a card shows on screen. */
export const cardRanges = {
  title: { from: 0, to: 12 },
  story: { from: 118, to: 140 },
  address: { from: 208, to: Infinity },
};
