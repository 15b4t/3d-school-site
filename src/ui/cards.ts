import { school } from '../content';
import { cardRanges } from '../world/stops';

type CardName = keyof typeof cardRanges;

export interface Cards {
  showFor: (distance: number) => void;
}

export function mountCards(container: HTMLElement): Cards {
  const cards: Record<CardName, HTMLElement> = {
    title: buildCard('title', [
      ['h1', school.nameBn],
      ['p', school.nameEn],
      ['small', school.tagline],
      ['span', 'Scroll to walk with her'],
    ]),
    story: buildCard('story', [
      ['h2', 'Our story'],
      ['p', school.story],
    ]),
    address: buildCard('address', [
      ['h2', 'How to get here'],
      ['p', school.address],
      ['p', `Phone: ${school.phone}`],
    ]),
  };
  container.append(...Object.values(cards));

  const showFor = (distance: number): void => {
    for (const [name, card] of Object.entries(cards)) {
      const { from, to } = cardRanges[name as CardName];
      card.classList.toggle('is-visible', distance >= from && distance <= to);
    }
  };

  return { showFor };
}

function buildCard(name: CardName, lines: [tag: string, text: string][]): HTMLElement {
  const card = document.createElement('section');
  card.className = `card card--${name}`;
  for (const [tag, text] of lines) {
    const element = document.createElement(tag);
    element.textContent = text;
    card.append(element);
  }
  return card;
}
