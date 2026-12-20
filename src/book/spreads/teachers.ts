import { h } from '../dom';
import { chapterHeading, hand, page, pageFooter, photo, tape } from '../pieces';
import type { Spread } from '../spread';
import { teachers, type Teacher } from '../../content/book';

export function teachersSpread(): Spread {
  return {
    id: 'teachers',
    title: teachers.title,
    left: page('left', ...headTeacher()),
    right: page('right', ...staffGrid()),
  };
}

function headTeacher(): Node[] {
  const { head } = teachers;
  return [
    chapterHeading(3, teachers.title),
    h('p', 'body-text', teachers.intro),
    h(
      'div',
      'head-teacher',
      teacherCard(
        { name: head.name, subject: head.role, photo: head.photo },
        'teacher-card--large',
      ),
      h(
        'div',
        'head-teacher__words',
        h('p', 'speech-bubble', head.message),
        hand(head.years, 'head-teacher__years'),
      ),
    ),
    pageFooter(5, 'none'),
  ];
}

function staffGrid(): Node[] {
  return [
    hand(teachers.gridTitle, 'section-label'),
    h(
      'div',
      'staff-grid',
      ...teachers.staff.map((teacher) => teacherCard(teacher)),
      h('div', 'staff-grid__more', hand(teachers.more)),
    ),
    pageFooter(6, 'turn'),
  ];
}

function teacherCard({ name, subject, photo: picture }: Teacher, extraClass = ''): HTMLElement {
  return h(
    'figure',
    `teacher-card ${extraClass}`.trim(),
    tape(),
    photo(picture, 'square'),
    h(
      'figcaption',
      '',
      h('strong', 'teacher-card__name', name),
      hand(subject, 'teacher-card__subject'),
    ),
  );
}
