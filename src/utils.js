/**
 * Tashkeel UI — core utilities.
 *
 * Pure functions with zero dependencies. They run in Node, the browser,
 * React, React Native (Hermes with Intl), or any other JavaScript runtime.
 */

const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩"; // U+0660–U+0669
const EASTERN_ARABIC = "۰۱۲۳۴۵۶۷۸۹"; // U+06F0–U+06F9 (Persian/Urdu forms)
const RTL_LANGUAGES = new Set(["ar", "he", "fa", "ur", "ps", "sd", "yi", "dv", "ckb"]);

/** Convert Latin digits (0-9) in a value to Arabic-Indic digits (٠-٩). */
export function toArabicDigits(value) {
  return String(value).replace(/[0-9]/g, (d) => ARABIC_INDIC[Number(d)]);
}

/** Convert Arabic-Indic (٠-٩) and Eastern Arabic (۰-۹) digits to Latin (0-9). */
export function toLatinDigits(value) {
  return String(value).replace(/[٠-٩۰-۹]/g, (ch) => {
    const arabicIndex = ARABIC_INDIC.indexOf(ch);
    if (arabicIndex !== -1) return String(arabicIndex);
    return String(EASTERN_ARABIC.indexOf(ch));
  });
}

/**
 * Return the text direction for a BCP-47 locale tag.
 * @example dirForLocale("ar-PS") // "rtl"
 * @example dirForLocale("en-US") // "ltr"
 */
export function dirForLocale(locale = "ar") {
  const language = String(locale).toLowerCase().split(/[-_]/)[0];
  return RTL_LANGUAGES.has(language) ? "rtl" : "ltr";
}

function numberingLocale(locale, digits) {
  const base = String(locale || "ar-PS").split("-u-")[0];
  const system = digits === "arab" ? "arab" : "latn";
  return `${base}-u-nu-${system}`;
}

function assertFinite(value, fnName) {
  const number = Number(value);
  if (!Number.isFinite(number)) {
    throw new TypeError(`${fnName}: expected a finite number, received ${String(value)}`);
  }
  return number;
}

/**
 * Format a number for an Arabic (or any) locale.
 *
 * Digits default to Latin (0-9), which is the common convention in
 * Palestinian and Levantine product UI for prices, IDs and phone numbers.
 * Pass `digits: "arab"` for Arabic-Indic digits (٠١٢٣).
 *
 * @example formatNumber(1234567)                    // "1,234,567"
 * @example formatNumber(1234567, { digits: "arab" }) // "١٬٢٣٤٬٥٦٧"
 */
export function formatNumber(value, options = {}) {
  const {
    locale = "ar-PS",
    digits = "latn",
    minimumFractionDigits,
    maximumFractionDigits,
    notation,
  } = options;
  const number = assertFinite(value, "formatNumber");
  return new Intl.NumberFormat(numberingLocale(locale, digits), {
    minimumFractionDigits,
    maximumFractionDigits,
    notation,
  }).format(number);
}

/**
 * Format money. Defaults to Israeli new shekel (ILS), the everyday
 * currency in Palestine; JOD and USD are first-class options.
 *
 * @example formatMoney(1250)                          // "₪1,250.00" (locale-dependent)
 * @example formatMoney(1250, "JOD")                   // Jordanian dinar
 * @example formatMoney(1250, "USD", { digits: "arab" })
 */
export function formatMoney(amount, currency = "ILS", options = {}) {
  const {
    locale = "ar-PS",
    digits = "latn",
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    currencyDisplay = "symbol",
  } = options;
  const number = assertFinite(amount, "formatMoney");
  return new Intl.NumberFormat(numberingLocale(locale, digits), {
    style: "currency",
    currency: String(currency).toUpperCase(),
    currencyDisplay,
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(number);
}

/**
 * Format a Palestinian phone number for display.
 *
 * Accepts local form (0591234567), international form (+970591234567),
 * 972-prefixed numbers, Arabic-Indic digits, spaces, dashes and
 * parentheses. Mobile numbers render as `059-123-4567`; landlines with a
 * two-digit area code render as `02-123-4567`. Unrecognised input is
 * returned trimmed and unchanged, so it is safe to use on free text.
 *
 * @example formatPhonePS("+970 59 123 4567") // "059-123-4567"
 * @example formatPhonePS("٠٥٩١٢٣٤٥٦٧")        // "059-123-4567"
 */
export function formatPhonePS(input) {
  if (input === null || input === undefined) return "";
  const raw = String(input).trim();
  let digits = toLatinDigits(raw).replace(/[^\d]/g, "");

  // Strip international prefixes down to the local 0-prefixed form.
  if (digits.startsWith("00970")) digits = `0${digits.slice(5)}`;
  else if (digits.startsWith("00972")) digits = `0${digits.slice(5)}`;
  else if (digits.startsWith("970") && digits.length >= 11) digits = `0${digits.slice(3)}`;
  else if (digits.startsWith("972") && digits.length >= 11) digits = `0${digits.slice(3)}`;

  // Mobile: 05X-XXX-XXXX (10 digits)
  if (/^05\d{8}$/.test(digits)) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  // Landline: 02-XXX-XXXX (9 digits) or 0XX-XXX-XXXX style area codes
  if (/^02\d{7}$/.test(digits)) {
    return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
  }
  if (/^0\d{8}$/.test(digits)) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return raw;
}

/**
 * Pick the correct Arabic plural form for a count.
 *
 * Arabic has six plural categories. Supply the forms you have; missing
 * forms fall back sensibly (few → many → other, and so on).
 *
 * @example
 * pluralizeArabic(1, { one: "طلب", two: "طلبان", few: "طلبات", many: "طلبًا", other: "طلب" })
 * // "طلب"
 * pluralizeArabic(5, { one: "طلب", two: "طلبان", few: "طلبات", many: "طلبًا", other: "طلب" })
 * // "طلبات"
 */
export function pluralizeArabic(count, forms = {}) {
  const n = Math.abs(Math.trunc(Number(count)));
  if (!Number.isFinite(n)) {
    throw new TypeError(`pluralizeArabic: expected a finite count, received ${String(count)}`);
  }
  const { zero, one, two, few, many, other } = forms;
  const fallback = other ?? many ?? few ?? one ?? "";
  if (n === 0) return zero ?? fallback;
  if (n === 1) return one ?? fallback;
  if (n === 2) return two ?? few ?? fallback;
  const mod100 = n % 100;
  if (mod100 >= 3 && mod100 <= 10) return few ?? many ?? fallback;
  if (mod100 >= 11 && mod100 <= 99) return many ?? few ?? fallback;
  return fallback;
}

/**
 * Human relative time in Arabic: "قبل ساعتين", "بعد ٣ أيام", "الآن".
 * Uses Intl.RelativeTimeFormat, so wording follows CLDR Arabic rules.
 *
 * @param {Date|number|string} date  The moment to describe.
 * @param {Date|number|string} [now] Reference moment (defaults to now).
 * @param {{ digits?: "latn"|"arab", locale?: string }} [options]
 */
export function relativeTimeArabic(date, now = new Date(), options = {}) {
  const { digits = "latn", locale = "ar" } = options;
  const target = new Date(date).getTime();
  const reference = new Date(now).getTime();
  if (!Number.isFinite(target) || !Number.isFinite(reference)) {
    throw new TypeError("relativeTimeArabic: expected valid dates");
  }
  const diffSeconds = Math.round((target - reference) / 1000);
  const abs = Math.abs(diffSeconds);

  const units = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["week", 60 * 60 * 24 * 7],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
    ["second", 1],
  ];
  const formatter = new Intl.RelativeTimeFormat(numberingLocale(locale, digits), {
    numeric: "auto",
    style: "long",
  });
  for (const [unit, seconds] of units) {
    if (abs >= seconds || unit === "second") {
      return formatter.format(Math.round(diffSeconds / seconds), unit);
    }
  }
  return formatter.format(0, "second");
}

/** Join class names, skipping falsy values. */
export function classNames(...parts) {
  return parts.flat(Infinity).filter(Boolean).join(" ");
}
