# Changelog

All notable changes to Tashkeel UI are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Planned
- Pagination, Tabs, Modal, Toast and Select/Menu components
- Hijri + Gregorian date formatting helpers
- npm publication

## [0.1.0] - 2026-12-30

### Added
- React components: `Button`, `Card`, `Stat`, `FormField`, `DataTable`,
  `Badge`, `Alert`, `EmptyState` — written with `React.createElement`,
  no JSX, no build step.
- Stylesheet (`tashkeel-ui/styles.css`) built entirely on CSS logical
  properties, with design tokens and dark mode via `[data-theme="dark"]`.
- Utilities: `formatMoney` (ILS/JOD/USD), `formatNumber`,
  `formatPhonePS`, `toArabicDigits`, `toLatinDigits`, `dirForLocale`,
  `pluralizeArabic` (six plural categories), `relativeTimeArabic`,
  `classNames`.
- TypeScript declarations (`index.d.ts`) for the full public API.
- Static Arabic RTL dashboard demo (`demo/index.html`) using only the
  stylesheet — no external assets.
- Utility test suite with the built-in Node test runner, and GitHub
  Actions CI on Node 20 and 22.
- English and Arabic READMEs, architecture notes, MIT license.
