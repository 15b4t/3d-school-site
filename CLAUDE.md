# 3D School Site

A scroll-driven 3D walk up the hill to Mohalchari Government Primary School.
A girl climbs a mountain trail; scrolling moves her. Static site, no backend.

Stack: Vite, TypeScript, Three.js, GSAP ScrollTrigger.

## Commits

- Small, logical commits. One change each.
- `type(scope): message`, e.g. `feat(scene): add trail`.
- No trailers.
- Push only after a major change, not after every commit.

## Code

Lint and types are enforced by `npm run check`; it must pass before every commit.
What the tools can't check:

- Code reads like a story. Names explain; comments are short and say why.
- Split a function when it reads better split. No fixed size.
- One abstraction level per place: rendering code renders, maths and scroll logic live elsewhere.

## Assets

- `assets-raw/` holds downloaded packs. Not committed.
- `public/models/` holds only models in use, as `.glb`, named `kebab-case` (`tree-pine-01.glb`).
- Every committed asset gets a line in `public/models/CREDITS.md`: name, source, licence.
