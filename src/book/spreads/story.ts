import { h } from '../dom';
import { chapterHeading, hand, page, pageFooter, snapshot, type Tint } from '../pieces';
import type { Spread } from '../spread';
import { story, type Milestone } from '../../content/book';

const DOT_TINTS: Tint[] = ['yellow', 'mint', 'lavender', 'sky', 'red'];

export function storySpread(): Spread {
  return {
    id: 'story',
    title: story.title,
    left: page('left', ...beginnings()),
    right: page('right', ...timeline()),
  };
}

function beginnings(): Node[] {
  return [
    chapterHeading(2, story.title),
    h('p', 'body-text', story.intro),
    h('div', 'story__old-photo', snapshot(story.oldPhoto.photo, story.oldPhoto.caption)),
    h(
      'blockquote',
      'quote-card',
      h('span', { class: 'quote-card__mark', 'aria-hidden': 'true' }, '“'),
      h('p', '', story.quote.text),
      hand(story.quote.by, 'quote-card__by'),
    ),
    pageFooter(3, 'none'),
  ];
}

function timeline(): Node[] {
  return [
    hand(story.timelineTitle, 'section-label'),
    h(
      'ol',
      'timeline',
      ...story.milestones.map((milestone, index) =>
        milestoneItem(milestone, DOT_TINTS[index] ?? 'yellow'),
      ),
    ),
    h(
      'div',
      'then-and-now',
      snapshot(story.then.photo, story.then.caption),
      hand('→', 'then-and-now__arrow'),
      snapshot(story.now.photo, story.now.caption),
    ),
    pageFooter(4, 'turn'),
  ];
}

function milestoneItem({ when, what, detail }: Milestone, tint: Tint): HTMLElement {
  return h(
    'li',
    'timeline__item',
    h('span', { class: `timeline__dot tint--${tint}`, 'aria-hidden': 'true' }),
    h('span', 'timeline__when', when),
    h('div', '', h('p', 'timeline__what', what), h('p', 'timeline__detail', detail)),
  );
}
