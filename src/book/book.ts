import { h } from './dom';
import type { Side } from './pieces';
import type { Spread } from './spread';
import { ui } from '../content/book';

export interface Position {
  spread: number;
  /** On narrow screens one page shows at a time; on wide screens this is ignored. */
  side: Side;
}

export interface BookParts {
  root: HTMLElement;
  book: HTMLElement;
  spreadElements: HTMLElement[];
  tabs: HTMLButtonElement[];
  previous: HTMLButtonElement;
  next: HTMLButtonElement;
}

export function buildBook(spreads: Spread[]): BookParts {
  const spreadElements = spreads.map((spread) =>
    h('article', { class: 'spread', 'aria-label': spread.title }, spread.left, spread.right),
  );
  const book = h(
    'div',
    'book',
    ...spreadElements,
    h('div', { class: 'spine', 'aria-hidden': 'true' }),
  );
  const tabs = spreads.map((spread) => h('button', { class: 'tab', type: 'button' }, spread.title));
  const previous = h(
    'button',
    { class: 'turn turn--previous', type: 'button', 'aria-label': ui.previous },
    '←',
  );
  const next = h(
    'button',
    { class: 'turn turn--next', type: 'button', 'aria-label': ui.next },
    '→',
  );

  const root = h(
    'main',
    'stage',
    h('nav', { class: 'tabs', 'aria-label': ui.contents }, ...tabs),
    h('div', 'book-frame', book, previous, next),
  );
  return { root, book, spreadElements, tabs, previous, next };
}

/** Shows one spread (and on phones, one of its pages); hides the rest from sight and from tab order. */
export function showPosition(parts: BookParts, { spread, side }: Position, isLast: boolean): void {
  parts.spreadElements.forEach((element, index) => {
    const isCurrent = index === spread;
    element.classList.toggle('is-current', isCurrent);
    element.dataset.show = side;
    element.inert = !isCurrent;
  });
  parts.tabs.forEach((tab, index) => {
    tab.toggleAttribute('aria-current', index === spread);
  });
  parts.previous.disabled = spread === 0 && side === 'left';
  parts.next.disabled = isLast;
}
