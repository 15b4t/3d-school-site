# School Picture Book

Website for Mohalchari Government Primary School, made to look like a handmade kids' encyclopedia:
two-page spreads you flip through. All text is in Bangla. Static site, no backend.

Stack: Vite, TypeScript, plain DOM (no framework). The 3D version lives on `archive/3d-walk`.

## Commits

- Small, logical commits. One change each.
- `type(scope): message`, e.g. `feat(cover): add fact cards`.
- No trailers.
- Push only after a major change, not after every commit.

## Code

Lint and types are enforced by `npm run check`; it must pass before every commit.
What the tools can't check:

- Code reads like a story. Names explain; comments are short and say why.
- Split a function when it reads better split. No fixed size.
- One abstraction level per place: spreads render, content holds words, the flipper handles turning.

## Content and photos

- Every word on the site lives in `src/content/`. Unknown facts stay as `[placeholders]`.
- Photos are hosted on Cloudinary, never committed. Content holds their links; a photo without a link shows a placeholder.
