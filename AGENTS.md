# Project Style Guide -- Modern Editorial

This website follows Lloyd's **Modern Editorial** personal style guide (version `1.0.1`).

## Design Tokens

- `app/styles/tokens.css` -- Authoritative CSS custom properties, light/dark/print palettes, typography variables, geometry tokens, and `.me-*` primitives.
- `app/styles/tailwind.theme.css` -- Tailwind CSS v4 `@custom-variant dark` and `@theme inline` semantic token mappings (`bg-canvas`, `bg-card`, `text-fg`, `text-muted-fg`, `border-line`, `bg-brand`, `text-highlight-strong`, and `bg-tint`).
- Import order in `app/globals.css`: `@import "tailwindcss";`, `@import "./styles/tokens.css";`, `@import "./styles/tailwind.theme.css";`.
- Typography: `Newsreader` (headings), `Inter` (body and UI), and `IBM Plex Mono` (code, dates, and tabular figures).
- Geometry: Standard editorial default (`4px` radius, `1px` hairline borders, `36px` control height, `65ch` prose measure).
- Contrast: Always use `--color-accent-strong` (`.me-badge-accent`) whenever accent text sits on `--color-soft-accent`.

## Writing and Mechanics Rules

Apply these six rules to every file, heading, label, code comment, commit message, and reply:

1. **Zero Em-Dashes (`U+2014`) or En-Dashes (`U+2013`):** Use a spaced double-hyphen (` -- `) for aside dashes and a plain hyphen (` - `) for ranges.
2. **Heading Case:** Use Title Case for all document titles and headings.
3. **Voice and Tone:** Keep writing crisp and plain-spoken using active voice.
4. **Day-First Dates:** Use `18 Dec 2026` in metadata, tables, headers, and resumes; use `18 December 2026` in running prose.
5. **Oxford Comma:** Always include the Oxford comma in lists of three or more items.
6. **Numbers in Prose:** Spell out one through nine in running prose; use numerals for 10+, dates, percentages, currency, measurements, and tables.
