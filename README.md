# Tashkeel UI

![Tashkeel UI banner](docs/demo.svg)

**Arabic-first React UI toolkit.** RTL-safe components, Palestinian phone formatting, ILS/JOD/USD money, Arabic pluralization and relative time — with **zero runtime dependencies** and no build step.

Most UI libraries treat Arabic as a translation layer bolted onto an LTR design. Tashkeel starts from the other end: Arabic typography, right-to-left layout, Latin-or-Arabic-Indic digits, and the everyday formats of Palestinian and Levantine products (shekel prices, `059-…` mobile numbers, cash-on-delivery statuses) are the defaults, not options.

[العربية](README.ar.md) · [Live demo](https://qaisamro.github.io/tashkeel-ui/demo/) · [Architecture](docs/architecture.md)

## Why Tashkeel?

- **Logical CSS only** — `margin-inline-start`, `padding-inline`, `border-inline-start`, `text-align: start`. The same stylesheet serves `dir="rtl"` and `dir="ltr"` with zero overrides.
- **Digits done right** — Latin digits by default (the Levantine product convention for prices and IDs), Arabic-Indic (`٠١٢٣`) one option away, and conversion both ways.
- **Real local formats** — `formatPhonePS("+970 59 123 4567")` → `"059-123-4567"`, money in ILS/JOD/USD via `Intl`, all six Arabic plural categories, and CLDR Arabic relative time ("قبل ساعتين").
- **No build step** — plain ESM JavaScript plus `index.d.ts` types. Components use `React.createElement`, so the package parses and runs in Node as-is.
- **Dark mode** — set `data-theme="dark"` on `<html>` or any ancestor.
- **Accessible by default** — labelled fields, `role="alert"` errors, focus-visible rings, `prefers-reduced-motion` support, sticky table headers with proper `scope`.

## Install

```bash
npm install github:qaisamro/tashkeel-ui
```

React 18+ is a peer dependency (only needed for the components; the utilities work anywhere).

## Quick start

```jsx
import { Button, Card, Stat, DataTable, Badge, formatMoney, formatPhonePS } from "tashkeel-ui";
import "tashkeel-ui/styles.css";

// <html lang="ar" dir="rtl"> — that's all the RTL setup there is.

export function Orders() {
  return (
    <Card title="أحدث الطلبات" subtitle="طلبات اليوم">
      <Stat label="مبيعات اليوم" value={formatMoney(4850, "ILS")} delta="18% عن أمس" trend="up" />
      <DataTable
        caption="طلبات اليوم"
        columns={[
          { key: "id", header: "رقم الطلب" },
          { key: "customer", header: "العميل" },
          { key: "phone", header: "الهاتف", render: (r) => formatPhonePS(r.phone) },
          { key: "total", header: "المبلغ", align: "end", render: (r) => formatMoney(r.total) },
          { key: "status", header: "الحالة", render: (r) => <Badge tone="success">{r.status}</Badge> },
        ]}
        rows={orders}
      />
      <Button variant="primary">طلب جديد</Button>
    </Card>
  );
}
```

## Components

| Component | Purpose | Key props |
|---|---|---|
| `Button` | Actions | `variant` (primary/secondary/ghost/danger), `size`, `loading` |
| `Card` | Panel with header/footer | `title`, `subtitle`, `actions`, `footer` |
| `Stat` | KPI tile | `label`, `value`, `delta`, `trend` (up/down/neutral), `hint` |
| `FormField` | Label + control + hint/error | `label`, `htmlFor`, `hint`, `error`, `required` |
| `DataTable` | RTL-safe table | `columns` (`align: start/center/end`, `render`), `rows`, `caption`, `emptyMessage`, `rowKey` |
| `Badge` | Status pill | `tone` (neutral/primary/success/warning/danger/info) |
| `Alert` | Inline message | `tone` (info/success/warning/danger), `title` |
| `EmptyState` | Zero-data placeholder | `title`, `description`, `action` |

Plain CSS classes (`tk-btn`, `tk-card`, `tk-table`, `tk-input`, …) are also available if you don't use React — the [demo](https://qaisamro.github.io/tashkeel-ui/demo/) is pure HTML + the stylesheet.

## Utilities

```js
import {
  formatMoney,        // formatMoney(1250) → "1,250.00 ₪"; formatMoney(99.5, "JOD")
  formatNumber,       // formatNumber(1234567) → "1,234,567"; { digits: "arab" } → "١٬٢٣٤٬٥٦٧"
  formatPhonePS,      // formatPhonePS("+970591234567") → "059-123-4567"
  toArabicDigits,     // "2026" → "٢٠٢٦"
  toLatinDigits,      // "٠٥٩" → "059"
  dirForLocale,       // dirForLocale("ar-PS") → "rtl"
  pluralizeArabic,    // all six Arabic plural categories
  relativeTimeArabic, // "قبل ساعتين" / "خلال 3 أيام"
} from "tashkeel-ui/utils";

pluralizeArabic(5, { one: "طلب", two: "طلبان", few: "طلبات", many: "طلبًا", other: "طلب" });
// "طلبات"
```

Utilities have no React dependency and can be imported on their own via `tashkeel-ui/utils`.

## RTL principles

1. **Never `left`/`right`.** Layout uses inline/block logical properties everywhere, so mirroring is automatic and bug-free.
2. **Numbers keep their direction.** Prices, phone numbers and codes are tabular and, where needed, `dir="ltr"` with `unicode-bidi: plaintext` — they never scramble inside Arabic sentences.
3. **Alignment follows reading order.** Text aligns `start`; numeric columns align `end`. No hard-coded sides.
4. **Arabic is the source language.** Demo copy, empty states and error messages are written in Arabic first, then translated — not the reverse.

## Demo

```bash
npm run demo        # serves the repo; open http://localhost:4173/demo/
```

The demo is a complete Arabic RTL dashboard (sidebar, stats, orders table, form with validation states, badges, empty state, dark-mode toggle) built from the stylesheet alone — no external assets.

## Development

```bash
npm test            # node:test suite for the utilities
npm run check       # syntax-check all JavaScript
```

No install step is needed to run the tests: there are no dependencies to fetch.

## Roadmap

- [ ] Pagination, Tabs, Modal, Toast, Select/Menu components
- [ ] Hijri + Gregorian date formatting helpers
- [ ] Storybook-style component gallery
- [ ] npm publication

## Author

**Qais Ahmad Amro** — full-stack web & mobile developer from Hebron, Palestine.
GitHub: [@qaisamro](https://github.com/qaisamro)

## License

[MIT](LICENSE) © 2026 Qais Ahmad Amro
