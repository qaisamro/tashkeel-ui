# Contributing to Tashkeel UI

Thanks for helping make Arabic-first UI better. Contributions in English
or Arabic are equally welcome.

## Ground rules

1. **Zero runtime dependencies.** If a change needs a dependency, open an
   issue first — the answer is usually to use a platform API (`Intl`,
   CSS logical properties) instead.
2. **No build step.** Source is plain ESM JavaScript; components use
   `React.createElement`, not JSX. Keep it that way so the package runs
   in Node as-is.
3. **Logical CSS only.** No `left`/`right` layout properties, no
   `[dir="rtl"]` override blocks. Use `inline-start`/`inline-end` and
   `block-start`/`block-end` so both directions work from one stylesheet.
4. **Arabic copy first.** New user-facing strings should be written in
   Arabic, then translated for the English README — not the reverse.
5. **Types stay in sync.** If you change the public API, update
   `src/index.d.ts` in the same pull request.

## Development

```bash
npm test        # utility tests (node:test, nothing to install)
npm run check   # syntax-check all JavaScript
npm run demo    # serve the repo, then open http://localhost:4173/demo/
```

There is nothing to install: the repo has no dependencies.

## Pull requests

- Add or update tests for utility changes (`test/utils.test.js`).
- Check the demo in both light and dark mode, and mentally flip it to
  `dir="ltr"` — layout should mirror without breakage.
- Keep commits focused; describe the user-visible change in the PR body.
- Update `CHANGELOG.md` under "Unreleased".

## Reporting issues

Include the browser/Node version, the locale and direction involved,
and a minimal reproduction. For formatting bugs, the exact input string
and the expected output help enormously.
