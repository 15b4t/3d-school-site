import { h } from '../dom';
import {
  doodle,
  factCard,
  hand,
  page,
  pageFooter,
  photo,
  snapshot,
  tape,
  type Tint,
} from '../pieces';
import type { Spread } from '../spread';
import { cover, school, ui } from '../../content/book';

export interface ChapterLink {
  id: string;
  title: string;
}

const FACT_TINTS: Tint[] = ['yellow', 'lavender', 'mint', 'sky'];

export function coverSpread(chapters: ChapterLink[]): Spread {
  return {
    id: 'cover',
    title: cover.title,
    left: page('left', ...titlePage()),
    right: page('right', ...introPage(chapters)),
  };
}

function titlePage(): Node[] {
  return [
    hand(`${ui.chapter('১')} · ${cover.chapterLabel}`, 'kicker'),
    h('h1', 'book-title', school.name),
    h('p', 'book-tagline', school.tagline),
    doodle('M2 9 C60 2 120 13 180 6 S270 4 298 8', '0 0 300 14', 'underline'),
    schoolPhotoWithNotes(),
    hand(cover.notes.underPhoto, 'cover__note'),
    pageFooter(1, 'none'),
  ];
}

function schoolPhotoWithNotes(): HTMLElement {
  return h(
    'div',
    'cover__photo',
    h('div', 'cover__print', tape(), tape(), photo(cover.photo)),
    callout(cover.notes.flag, 'flag', 'M10 40 Q60 10 120 30'),
    callout(cover.notes.verandah, 'verandah', 'M8 20 Q60 70 140 60'),
  );
}

/** A handwritten label with a dotted line pointing at part of the photo. */
function callout(text: string, place: string, line: string): HTMLElement {
  return h('div', `callout callout--${place}`, doodle(line, '0 0 160 90', 'pointer'), hand(text));
}

function introPage(chapters: ChapterLink[]): Node[] {
  return [
    h('p', 'lead-paragraph', h('span', 'lead-in', cover.introLead), ` ${cover.intro}`),
    h(
      'div',
      'fact-grid',
      ...cover.facts.map((fact, index) => factCard(fact, FACT_TINTS[index] ?? 'yellow')),
    ),
    h(
      'div',
      'cover__photos',
      snapshot(cover.assembly.photo, cover.assembly.caption, 'round'),
      snapshot(cover.classroom.photo, cover.classroom.caption),
      h(
        'div',
        'did-you-know',
        hand(cover.didYouKnow.title, 'did-you-know__title'),
        h('p', '', cover.didYouKnow.text),
      ),
    ),
    contents(chapters),
    pageFooter(2, 'turn'),
  ];
}

function contents(chapters: ChapterLink[]): HTMLElement {
  const links = chapters.map((chapter) => h('a', { href: `#${chapter.id}` }, chapter.title));
  return h(
    'nav',
    { class: 'contents', 'aria-label': cover.insideLabel },
    h('strong', '', cover.insideLabel),
    ...links,
  );
}
