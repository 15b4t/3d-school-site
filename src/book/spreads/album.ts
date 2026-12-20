import { h } from '../dom';
import { chapterHeading, hand, page, pageFooter, snapshot } from '../pieces';
import type { Spread } from '../spread';
import { album } from '../../content/book';

export function albumSpread(): Spread {
  return {
    id: 'album',
    title: album.title,
    left: page(
      'left',
      chapterHeading(5, album.title),
      h(
        'div',
        'album-grid album-grid--two',
        h(
          'div',
          'album-grid__wide',
          snapshot(album.sportsDay.photo, album.sportsDay.caption, 'wide'),
        ),
        snapshot(album.victoryDay.photo, album.victoryDay.caption),
        snapshot(album.bookDay.photo, album.bookDay.caption),
      ),
      pageFooter(9, 'none'),
    ),
    right: page(
      'right',
      h(
        'div',
        'album-grid album-grid--three',
        snapshot(album.culture.photo, album.culture.caption, 'portrait'),
        snapshot(album.classroom.photo, album.classroom.caption, 'portrait'),
        snapshot(album.play.photo, album.play.caption, 'portrait'),
        h('div', 'album-grid__wide', snapshot(album.view.photo, album.view.caption, 'wide')),
        h(
          'div',
          'more-coming',
          hand(album.moreComing.title, 'more-coming__title'),
          h('p', '', album.moreComing.text),
        ),
      ),
      pageFooter(10, 'end'),
    ),
  };
}
