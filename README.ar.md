# تشكيل — Tashkeel UI

![شعار تشكيل](docs/demo.svg)

**مكتبة واجهات React عربية أولاً.** مكونات آمنة مع اتجاه RTL، تنسيق أرقام هواتف فلسطينية، أموال بالشيكل والدينار والدولار، جمع عربي صحيح ووقت نسبي بالعربية — **دون أي اعتماديات تشغيل** ودون خطوة بناء.

معظم مكتبات الواجهات تعامل العربية كطبقة ترجمة فوق تصميم إنجليزي. تشكيل تبدأ من الطرف الآخر: الطباعة العربية، التخطيط من اليمين لليسار، الأرقام اللاتينية أو العربية، والصيغ اليومية للمنتجات الفلسطينية والشامية (أسعار بالشيكل، أرقام جوال تبدأ بـ 059، حالات الدفع عند الاستلام) هي الأساس لا خياراً إضافياً.

[English](README.md) · [العرض التجريبي](https://qaisamro.github.io/tashkeel-ui/demo/) · [المعمارية](docs/architecture.md)

## لماذا تشكيل؟

- **خصائص CSS منطقية فقط** — `margin-inline-start` و`padding-inline` و`text-align: start`. نفس ملف الأنماط يخدم `dir="rtl"` و`dir="ltr"` دون أي تجاوزات.
- **أرقام صحيحة** — أرقام لاتينية افتراضياً (وهي عادة المنتجات الشامية في الأسعار والمعرّفات)، والأرقام العربية (٠١٢٣) على بُعد خيار واحد، مع تحويل بالاتجاهين.
- **صيغ محلية حقيقية** — `formatPhonePS("+970 59 123 4567")` تعطي `"059-123-4567"`، أموال ILS/JOD/USD عبر `Intl`، فئات الجمع العربية الست كلها، ووقت نسبي عربي وفق CLDR («قبل ساعتين»).
- **دون خطوة بناء** — JavaScript بصيغة ESM مع أنواع `index.d.ts`. المكونات تستخدم `React.createElement` فتعمل الحزمة في Node كما هي.
- **وضع ليلي** — ضع `data-theme="dark"` على `<html>` أو أي عنصر أب.
- **إتاحة افتراضية** — حقول مُعنوَنة، أخطاء بـ `role="alert"`، حلقات تركيز واضحة، دعم `prefers-reduced-motion`، ورؤوس جداول ثابتة مع `scope` صحيح.

## التثبيت

```bash
npm install github:qaisamro/tashkeel-ui
```

React 18+ اعتماد نظير (يلزم للمكونات فقط؛ الأدوات المساعدة تعمل في أي مكان).

## بداية سريعة

```jsx
import { Button, Card, DataTable, Badge, formatMoney, formatPhonePS } from "tashkeel-ui";
import "tashkeel-ui/styles.css";

// <html lang="ar" dir="rtl"> — هذا كل إعداد RTL المطلوب.

export function Orders() {
  return (
    <Card title="أحدث الطلبات" subtitle="طلبات اليوم">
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

## المكونات

| المكون | الغرض | أهم الخصائص |
|---|---|---|
| `Button` | أزرار الإجراءات | `variant`، `size`، `loading` |
| `Card` | بطاقة برأس وتذييل | `title`، `subtitle`، `actions`، `footer` |
| `Stat` | مؤشر أداء | `label`، `value`، `delta`، `trend`، `hint` |
| `FormField` | عنوان + حقل + تلميح/خطأ | `label`، `htmlFor`، `hint`، `error`، `required` |
| `DataTable` | جدول آمن مع RTL | `columns`، `rows`، `caption`، `emptyMessage`، `rowKey` |
| `Badge` | شارة حالة | `tone` |
| `Alert` | رسالة تنبيه | `tone`، `title` |
| `EmptyState` | حالة عدم وجود بيانات | `title`، `description`، `action` |

تتوفر أيضاً كلاسات CSS مباشرة (`tk-btn`، `tk-card`، `tk-table`، `tk-input`…) إن لم تستخدم React — العرض التجريبي HTML خالص مع ملف الأنماط.

## الأدوات المساعدة

```js
import {
  formatMoney,        // formatMoney(1250) → "1,250.00 ₪"
  formatNumber,       // formatNumber(1234567) → "1,234,567"
  formatPhonePS,      // formatPhonePS("+970591234567") → "059-123-4567"
  toArabicDigits,     // "2026" → "٢٠٢٦"
  toLatinDigits,      // "٠٥٩" → "059"
  dirForLocale,       // dirForLocale("ar-PS") → "rtl"
  pluralizeArabic,    // فئات الجمع العربية الست
  relativeTimeArabic, // "قبل ساعتين" / "خلال 3 أيام"
} from "tashkeel-ui/utils";
```

## مبادئ RTL

1. **لا `left` ولا `right` أبداً.** التخطيط بخصائص منطقية، فالانعكاس تلقائي وخالٍ من الأخطاء.
2. **الأرقام تحتفظ باتجاهها.** الأسعار والهواتف والرموز لا تتشوش داخل الجمل العربية.
3. **المحاذاة تتبع ترتيب القراءة.** النص `start` والأعمدة الرقمية `end`.
4. **العربية لغة المصدر.** نصوص العرض والحالات الفارغة ورسائل الخطأ مكتوبة بالعربية أولاً ثم تُترجم.

## العرض التجريبي والتطوير

```bash
npm run demo   # ثم افتح http://localhost:4173/demo/
npm test       # اختبارات الأدوات المساعدة
npm run check  # فحص صياغة كل ملفات JavaScript
```

لا حاجة لأي تثبيت لتشغيل الاختبارات: لا اعتماديات أصلاً.

## المؤلف

**Qais Ahmad Amro** — مطوّر ويب وموبايل Full-Stack من الخليل، فلسطين.
GitHub: [@qaisamro](https://github.com/qaisamro)

## الترخيص

[MIT](LICENSE) © 2026 Qais Ahmad Amro
