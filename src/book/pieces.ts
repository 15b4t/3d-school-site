import { h, inBanglaDigits } from './dom';
import { ui, type Fact, type Photo } from '../content/book';

export type Side = 'left' | 'right';
export type Tint = 'yellow' | 'lavender' | 'mint' | 'sky' | 'peach' | 'red';
type Shape = 'landscape' | 'square' | 'portrait' | 'wide' | 'round';

export function page(side: Side, ...children: Node[]): HTMLElement {
  return h('section', `page page--${side}`, ...children);
}

export function chapterHeading(number: number, title: string): DocumentFragment {
  const heading = document.createDocumentFragment();
  heading.append(
    hand(ui.chapter(inBanglaDigits(number)), 'kicker'),
    h('h2', 'chapter-title', title),
  );
  return heading;
}

/** Handwritten note, as if added with a pen after the page was printed. */
export function hand(text: string, className = ''): HTMLParagraphElement {
  return h('p', `hand ${className}`.trim(), text);
}

export function photo(picture: Photo, shape: Shape = 'landscape'): HTMLElement {
  const frame = h('div', `photo photo--${shape}`);
  if (picture.src) {
    frame.append(h('img', { src: picture.src, alt: picture.label, loading: 'lazy' }));
  } else {
    frame.append(h('span', 'photo__placeholder', picture.label));
  }
  return frame;
}

/** A printed photo with a white border, a little crooked, held on with tape. */
export function snapshot(picture: Photo, caption: string, shape: Shape = 'landscape'): HTMLElement {
  return h('figure', 'snapshot', tape(), photo(picture, shape), h('figcaption', 'hand', caption));
}

export function factCard({ label, value }: Fact, tint: Tint): HTMLElement {
  return h(
    'div',
    `fact tint--${tint}`,
    h('span', 'hand', label),
    h('strong', 'fact__value', value),
  );
}

export function pageFooter(number: number, ending: 'turn' | 'end' | 'none'): HTMLElement {
  return h(
    'footer',
    'page-footer',
    hand(inBanglaDigits(number), 'page-number'),
    ending === 'turn' && hand(ui.turnPage, 'turn-hint'),
    ending === 'end' && h('span', 'end-stamp', h('span', 'hand', ui.end)),
  );
}

export function tape(): HTMLElement {
  return h('span', { class: 'tape', 'aria-hidden': 'true' });
}

const SVG = 'http://www.w3.org/2000/svg';

/** A small decorative pen stroke: an underline, an arrow, a dotted pointer. */
export function doodle(path: string, viewBox: string, className: string): SVGSVGElement {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('class', `doodle ${className}`);
  svg.setAttribute('aria-hidden', 'true');
  const stroke = document.createElementNS(SVG, 'path');
  stroke.setAttribute('d', path);
  svg.append(stroke);
  return svg;
}
