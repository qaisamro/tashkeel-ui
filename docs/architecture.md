# Tashkeel UI — Architecture

## Design goals

1. **Arabic-first, not Arabic-also.** Defaults (RTL layout, Latin digits for
   prices/IDs, ILS currency, Palestinian phone shapes, Arabic copy) match
   Levantine product reality. Everything else is an option.
2. **Zero runtime dependencies, zero build step.** The package is plain ESM
   JavaScript. It can be imported by a bundler, by Node directly, or copied
   into a project as-is. Types ship as a hand-written `index.d.ts`.
3. **One stylesheet, both directions.** All layout uses CSS logical
   properties, so `dir="rtl"` and `dir="ltr"` need no separate builds,
   no `[dir="rtl"]` overrides, and no flipping utilities.

## Layout of the package

```
src/
  utils.js       Pure formatting/i18n functions (no React, no DOM)
  components.js  React components via React.createElement (no JSX)
  index.js       Public entry: re-exports utils + components
  index.d.ts     TypeScript declarations for the whole public API
  tashkeel.css   Design tokens + component classes (logical properties)
demo/
  index.html     Static RTL dashboard using only the CSS classes
test/
  utils.test.js  node:test suite for the utilities
```

The split is deliberate: `tashkeel-ui/utils` can be used from a backend,
a CLI, or a non-React frontend without pulling React in. React is an
optional peer dependency.

## Why React.createElement instead of JSX?

JSX would force every consumer (and this repo's own tests) through a
transpiler. `React.createElement` keeps the source directly executable
in Node, which means `node --check` validates it, tests import it
without configuration, and the published artifact is exactly the source
in the repo — nothing to drift between `src/` and `dist/`. Consumers
still write normal JSX; only the library internals avoid it.

## CSS strategy

- **Design tokens** are CSS custom properties on `:root`
  (`--tk-surface`, `--tk-text`, `--tk-primary`, …). Theming is overriding
  variables; dark mode is one attribute selector, `[data-theme="dark"]`,
  that redefines the tokens.
- **Logical properties everywhere**: `padding-inline`, `margin-inline-start`,
  `border-inline-start`, `inset-block-start`, `text-align: start/end`,
  `inline-size`. A grep for `left`/`right` in the stylesheet returns
  nothing layout-related — that is an invariant worth keeping.
- **Class prefix `tk-`** avoids collisions when the stylesheet is dropped
  into an existing app. BEM-style modifiers (`tk-btn--primary`,
  `tk-stat__value`) keep specificity flat.
- **Numbers**: `font-variant-numeric: tabular-nums` on stats and
  end-aligned table cells; phone/code inputs use `dir="ltr"` with
  `unicode-bidi: plaintext` so they render predictably inside RTL forms.

## Utilities

All formatting delegates to the platform `Intl` APIs (CLDR data) rather
than hand-rolled tables:

- `formatNumber` / `formatMoney` build a locale with an explicit
  numbering system (`ar-PS-u-nu-latn` or `-u-nu-arab`), which is what
  makes the digit choice reliable across browsers.
- `relativeTimeArabic` picks the largest sensible unit and lets
  `Intl.RelativeTimeFormat` produce correct Arabic ("قبل ساعتين",
  "خلال 3 أيام"), including dual forms.
- `pluralizeArabic` implements the six CLDR Arabic plural categories
  (zero/one/two/few/many/other) with graceful fallbacks for partial
  form sets.
- `formatPhonePS` normalises +970/+972/00970 prefixes and Arabic-Indic
  digits down to the local `0…` form, then groups mobile
  (`059-123-4567`) and landline (`02-234-5678`) numbers. Unrecognised
  input is returned unchanged — the function is safe on free text.

## Accessibility

- `FormField` renders a real `<label htmlFor>`, marks required fields,
  and exposes errors with `role="alert"`.
- `Alert` uses `role="alert"` for danger and `role="status"` otherwise.
- `Button` sets `aria-busy` while loading and disables itself.
- `DataTable` uses `<caption>`, `scope="col"`, and a real empty-state row.
- Focus is visible (`:focus-visible` rings) and motion respects
  `prefers-reduced-motion`.

## Testing & CI

`npm test` runs the built-in Node test runner against `test/` — no test
framework to install. GitHub Actions runs the suite and a syntax check
on Node 20 and 22 for every push and pull request.

## Known limitations

- Components are presentational; stateful widgets (Modal, Tabs, Toast,
  Pagination) are on the roadmap.
- `formatPhonePS` targets Palestinian numbering; other countries should
  add their own formatter rather than stretching this one.
- The stylesheet assumes a system Arabic font stack; bundling a webfont
  is left to the consuming app so the package stays asset-free.
