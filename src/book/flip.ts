import { h } from './dom';
import type { Spread } from './spread';

export type Direction = 'forward' | 'back';

const TURN = { duration: 800, easing: 'cubic-bezier(.45,.05,.3,1)' };

/**
 * Turns a page like a real book: the leaf being turned carries the old page on its front
 * and the new page on its back, while the page that stays put waits underneath.
 * Call it after the new spread is already showing.
 */
export async function turnPage(
  book: HTMLElement,
  from: Spread,
  to: Spread,
  direction: Direction,
): Promise<void> {
  const forward = direction === 'forward';
  const leaf = h(
    'div',
    { class: `leaf leaf--${forward ? 'right' : 'left'}`, 'aria-hidden': 'true' },
    leafFace(forward ? from.right : from.left, 'front'),
    leafFace(forward ? to.left : to.right, 'back'),
  );
  const stayingPage = h(
    'div',
    { class: `still still--${forward ? 'left' : 'right'}`, 'aria-hidden': 'true' },
    copyOf(forward ? from.left : from.right),
  );
  book.append(stayingPage, leaf);

  const angle = forward ? -180 : 180;
  await leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${angle}deg)` }], TURN)
    .finished;
  stayingPage.remove();
  leaf.remove();
}

/** On phones a page slides in from the side it came from. */
export async function slideIn(page: HTMLElement, direction: Direction): Promise<void> {
  const from = direction === 'forward' ? '12%' : '-12%';
  await page.animate(
    [
      { opacity: 0, transform: `translateX(${from})` },
      { opacity: 1, transform: 'translateX(0)' },
    ],
    { duration: 350, easing: 'ease-out' },
  ).finished;
}

function leafFace(page: HTMLElement, side: 'front' | 'back'): HTMLElement {
  return h('div', `leaf__face leaf__face--${side}`, copyOf(page));
}

function copyOf(page: HTMLElement): Node {
  return page.cloneNode(true);
}
