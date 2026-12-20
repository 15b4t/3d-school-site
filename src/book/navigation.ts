import { showPosition, type BookParts, type Position } from './book';
import { slideIn, turnPage, type Direction } from './flip';
import type { Spread } from './spread';

const SWIPE_DISTANCE = 50;
const narrowScreen = matchMedia('(max-width: 820px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** Keeps track of where the reader is and turns pages from buttons, keys, swipes and links. */
export function startNavigation(parts: BookParts, spreads: Spread[]): void {
  let position = positionFromHash(spreads) ?? { spread: 0, side: 'left' };
  let turning = false;
  const lastSpread = spreads.length - 1;

  const isLast = ({ spread, side }: Position): boolean =>
    spread === lastSpread && (!narrowScreen.matches || side === 'right');

  const goTo = async (target: Position): Promise<void> => {
    if (turning || samePosition(target, position)) {
      return;
    }
    turning = true;
    const from = position;
    position = target;
    showPosition(parts, target, isLast(target));
    updateHash(spreads, target);
    await animateTurn(parts, spreads, from, target);
    turning = false;
  };

  const step = (direction: Direction): void => {
    const target = neighbour(position, direction, lastSpread);
    if (target) {
      void goTo(target);
    }
  };

  parts.next.addEventListener('click', () => {
    step('forward');
  });
  parts.previous.addEventListener('click', () => {
    step('back');
  });
  parts.tabs.forEach((tab, spread) => {
    tab.addEventListener('click', () => void goTo({ spread, side: 'left' }));
  });
  listenForKeys(step);
  listenForSwipes(parts.book, step);
  window.addEventListener('hashchange', () => {
    const target = positionFromHash(spreads);
    if (target && target.spread !== position.spread) {
      void goTo(target);
    }
  });
  narrowScreen.addEventListener('change', () => {
    showPosition(parts, position, isLast(position));
  });

  showPosition(parts, position, isLast(position));
}

function neighbour(position: Position, direction: Direction, lastSpread: number): Position | null {
  if (narrowScreen.matches) {
    return neighbouringPage(position, direction, lastSpread);
  }
  const spread = position.spread + (direction === 'forward' ? 1 : -1);
  return spread >= 0 && spread <= lastSpread ? { spread, side: 'left' } : null;
}

/** On phones every page is its own stop: left page, right page, then the next spread. */
function neighbouringPage(
  { spread, side }: Position,
  direction: Direction,
  lastSpread: number,
): Position | null {
  if (direction === 'forward') {
    if (side === 'left') {
      return { spread, side: 'right' };
    }
    return spread < lastSpread ? { spread: spread + 1, side: 'left' } : null;
  }
  if (side === 'right') {
    return { spread, side: 'left' };
  }
  return spread > 0 ? { spread: spread - 1, side: 'right' } : null;
}

async function animateTurn(
  parts: BookParts,
  spreads: Spread[],
  from: Position,
  to: Position,
): Promise<void> {
  if (reducedMotion.matches) {
    return;
  }
  const direction: Direction = isAfter(to, from) ? 'forward' : 'back';
  const target = spreads[to.spread];
  const origin = spreads[from.spread];
  if (!target || !origin) {
    return;
  }
  if (narrowScreen.matches) {
    await slideIn(to.side === 'left' ? target.left : target.right, direction);
  } else if (Math.abs(to.spread - from.spread) === 1) {
    await turnPage(parts.book, origin, target, direction);
  }
}

function listenForKeys(step: (direction: Direction) => void): void {
  window.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      step('forward');
    } else if (event.key === 'ArrowLeft') {
      step('back');
    }
  });
}

function listenForSwipes(surface: HTMLElement, step: (direction: Direction) => void): void {
  let startX: number | null = null;
  surface.addEventListener('pointerdown', (event) => {
    startX = event.clientX;
  });
  surface.addEventListener('pointerup', (event) => {
    if (startX === null) {
      return;
    }
    const travelled = event.clientX - startX;
    startX = null;
    if (Math.abs(travelled) >= SWIPE_DISTANCE) {
      step(travelled < 0 ? 'forward' : 'back');
    }
  });
}

function positionFromHash(spreads: Spread[]): Position | null {
  const spread = spreads.findIndex((candidate) => `#${candidate.id}` === location.hash);
  return spread >= 0 ? { spread, side: 'left' } : null;
}

function updateHash(spreads: Spread[], { spread }: Position): void {
  const id = spreads[spread]?.id;
  if (id && location.hash !== `#${id}`) {
    history.replaceState(null, '', `#${id}`);
  }
}

function samePosition(a: Position, b: Position): boolean {
  return a.spread === b.spread && (a.side === b.side || !narrowScreen.matches);
}

function isAfter(a: Position, b: Position): boolean {
  return a.spread > b.spread || (a.spread === b.spread && a.side === 'right' && b.side === 'left');
}
