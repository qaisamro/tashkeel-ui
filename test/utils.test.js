import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  toArabicDigits,
  toLatinDigits,
  dirForLocale,
  formatNumber,
  formatMoney,
  formatPhonePS,
  pluralizeArabic,
  relativeTimeArabic,
  classNames,
} from "../src/utils.js";

describe("digit conversion", () => {
  it("converts Latin digits to Arabic-Indic", () => {
    assert.equal(toArabicDigits("0591234567"), "٠٥٩١٢٣٤٥٦٧");
    assert.equal(toArabicDigits(2026), "٢٠٢٦");
    assert.equal(toArabicDigits("no digits"), "no digits");
  });

  it("converts Arabic-Indic and Eastern Arabic digits back to Latin", () => {
    assert.equal(toLatinDigits("٠٥٩١٢٣٤٥٦٧"), "0591234567");
    assert.equal(toLatinDigits("۰۱۲۳"), "0123");
    assert.equal(toLatinDigits(toArabicDigits("42")), "42");
  });
});

describe("dirForLocale", () => {
  it("detects RTL languages", () => {
    assert.equal(dirForLocale("ar"), "rtl");
    assert.equal(dirForLocale("ar-PS"), "rtl");
    assert.equal(dirForLocale("he-IL"), "rtl");
    assert.equal(dirForLocale("fa"), "rtl");
  });

  it("defaults other languages to LTR", () => {
    assert.equal(dirForLocale("en-US"), "ltr");
    assert.equal(dirForLocale("fr"), "ltr");
  });
});

describe("formatNumber", () => {
  it("groups thousands with Latin digits by default", () => {
    assert.equal(formatNumber(1234567), "1,234,567");
    assert.equal(formatNumber(0), "0");
  });

  it("supports Arabic-Indic digits", () => {
    const out = formatNumber(1234, { digits: "arab" });
    assert.ok(out.includes("١"), `expected Arabic digits in ${out}`);
    assert.ok(!/[0-9]/.test(out), `expected no Latin digits in ${out}`);
  });

  it("rejects non-finite values", () => {
    assert.throws(() => formatNumber(Number.NaN), TypeError);
    assert.throws(() => formatNumber("abc"), TypeError);
  });
});

describe("formatMoney", () => {
  it("formats ILS with the shekel symbol by default", () => {
    const out = formatMoney(1250);
    assert.ok(out.includes("₪"), `expected ₪ in ${out}`);
    assert.ok(out.includes("1,250"), `expected grouped amount in ${out}`);
  });

  it("formats JOD and USD", () => {
    assert.ok(formatMoney(99.5, "USD").includes("$"));
    const jod = formatMoney(99.5, "JOD");
    assert.ok(jod.includes("99"), `expected amount in ${jod}`);
    assert.notEqual(jod, formatMoney(99.5, "USD"));
  });

  it("supports Arabic-Indic digits and zero decimals", () => {
    const out = formatMoney(500, "ILS", {
      digits: "arab",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    assert.ok(out.includes("٥٠٠"), `expected ٥٠٠ in ${out}`);
  });
});

describe("formatPhonePS", () => {
  it("formats local mobile numbers", () => {
    assert.equal(formatPhonePS("0591234567"), "059-123-4567");
    assert.equal(formatPhonePS("0569876543"), "056-987-6543");
  });

  it("normalises international prefixes", () => {
    assert.equal(formatPhonePS("+970591234567"), "059-123-4567");
    assert.equal(formatPhonePS("+970 59 123 4567"), "059-123-4567");
    assert.equal(formatPhonePS("00970591234567"), "059-123-4567");
    assert.equal(formatPhonePS("+972591234567"), "059-123-4567");
  });

  it("accepts Arabic-Indic digits and punctuation", () => {
    assert.equal(formatPhonePS("٠٥٩١٢٣٤٥٦٧"), "059-123-4567");
    assert.equal(formatPhonePS("(059) 123-4567"), "059-123-4567");
  });

  it("formats landlines", () => {
    assert.equal(formatPhonePS("022345678"), "02-234-5678");
  });

  it("returns unrecognised input unchanged and handles empty values", () => {
    assert.equal(formatPhonePS("123"), "123");
    assert.equal(formatPhonePS(""), "");
    assert.equal(formatPhonePS(null), "");
    assert.equal(formatPhonePS(undefined), "");
  });
});

describe("pluralizeArabic", () => {
  const forms = {
    zero: "لا طلبات",
    one: "طلب واحد",
    two: "طلبان",
    few: "طلبات",
    many: "طلبًا",
    other: "طلب",
  };

  it("covers all six Arabic plural categories", () => {
    assert.equal(pluralizeArabic(0, forms), "لا طلبات");
    assert.equal(pluralizeArabic(1, forms), "طلب واحد");
    assert.equal(pluralizeArabic(2, forms), "طلبان");
    assert.equal(pluralizeArabic(5, forms), "طلبات");
    assert.equal(pluralizeArabic(10, forms), "طلبات");
    assert.equal(pluralizeArabic(25, forms), "طلبًا");
    assert.equal(pluralizeArabic(100, forms), "طلب");
    assert.equal(pluralizeArabic(103, forms), "طلبات");
  });

  it("falls back when forms are missing", () => {
    assert.equal(pluralizeArabic(3, { other: "عنصر" }), "عنصر");
    assert.equal(pluralizeArabic(1, { one: "عنصر", other: "عناصر" }), "عنصر");
  });
});

describe("relativeTimeArabic", () => {
  const now = new Date("2026-12-30T12:00:00Z");

  it("describes the past in Arabic", () => {
    const twoHoursAgo = new Date(now.getTime() - 2 * 60 * 60 * 1000);
    assert.ok(relativeTimeArabic(twoHoursAgo, now).includes("قبل"));
    const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
    assert.ok(relativeTimeArabic(fiveMinutesAgo, now).includes("قبل"));
  });

  it("describes the future in Arabic", () => {
    const inThreeDays = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
    assert.match(relativeTimeArabic(inThreeDays, now), /بعد|خلال/);
  });

  it("rejects invalid dates", () => {
    assert.throws(() => relativeTimeArabic("not-a-date", now), TypeError);
  });
});

describe("classNames", () => {
  it("joins truthy class names only", () => {
    assert.equal(classNames("a", false, null, undefined, "b"), "a b");
    assert.equal(classNames(), "");
  });
});
