import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollProgress {
  /** 0 at the top of the page, 1 at the bottom, eased so she never jumps. */
  current: () => number;
  jumpTo: (progress: number) => void;
}

export function followScroll(track: HTMLElement): ScrollProgress {
  const state = { progress: 0 };
  const trigger = ScrollTrigger.create({
    trigger: track,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: ({ progress }) => {
      gsap.to(state, { progress, duration: 0.8, ease: 'power2.out', overwrite: true });
    },
  });

  const jumpTo = (progress: number): void => {
    const top = trigger.start + (trigger.end - trigger.start) * progress;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return { current: () => state.progress, jumpTo };
}
