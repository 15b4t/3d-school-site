import { h, inBanglaDigits } from '../dom';
import { chapterHeading, hand, page, pageFooter, photo, type Tint } from '../pieces';
import type { Spread } from '../spread';
import { schoolDay, type DayStop } from '../../content/book';

const STOP_TINTS: Tint[] = ['yellow', 'mint', 'lavender', 'sky', 'peach', 'red'];
const MORNING = 3;

export function daySpread(): Spread {
  const morning = schoolDay.stops.slice(0, MORNING);
  const afternoon = schoolDay.stops.slice(MORNING);
  return {
    id: 'day',
    title: schoolDay.title,
    left: page(
      'left',
      chapterHeading(4, schoolDay.title),
      h('p', 'body-text', schoolDay.intro),
      stopList(morning, 0),
      pageFooter(7, 'none'),
    ),
    right: page(
      'right',
      stopList(afternoon, MORNING),
      h(
        'aside',
        'tiffin-note',
        hand(schoolDay.tiffin.title, 'tiffin-note__title'),
        h('p', '', schoolDay.tiffin.text),
      ),
      pageFooter(8, 'turn'),
    ),
  };
}

function stopList(stops: DayStop[], firstIndex: number): HTMLElement {
  return h('ol', 'day-stops', ...stops.map((stop, index) => dayStop(stop, firstIndex + index)));
}

function dayStop({ time, what, detail, photo: picture }: DayStop, index: number): HTMLElement {
  return h(
    'li',
    'day-stop',
    h('span', `day-stop__number tint--${STOP_TINTS[index] ?? 'yellow'}`, inBanglaDigits(index + 1)),
    photo(picture, 'landscape'),
    h(
      'div',
      'day-stop__words',
      hand(time, 'day-stop__time'),
      h('p', 'day-stop__what', what),
      h('p', 'day-stop__detail', detail),
    ),
  );
}
