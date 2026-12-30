/**
 * Tashkeel UI — React components.
 *
 * Written with React.createElement (no JSX) so the package runs and
 * parses in plain Node with no build step. Styling lives in
 * tashkeel.css and uses CSS logical properties throughout, so every
 * component mirrors correctly in RTL without extra props.
 */
import React from "react";
import { classNames } from "./utils.js";

const h = React.createElement;

/**
 * Button. Variants: primary | secondary | ghost | danger.
 * Sizes: sm | md | lg. `loading` disables the button and sets aria-busy.
 */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className,
  children,
  ...rest
}) {
  return h(
    "button",
    {
      type,
      disabled: disabled || loading,
      "aria-busy": loading || undefined,
      className: classNames("tk-btn", `tk-btn--${variant}`, `tk-btn--${size}`, className),
      ...rest,
    },
    loading ? h("span", { className: "tk-spinner", "aria-hidden": "true" }) : null,
    children,
  );
}

/** Card with optional title, subtitle, header actions and footer. */
export function Card({ title, subtitle, actions, footer, className, children, ...rest }) {
  return h(
    "section",
    { className: classNames("tk-card", className), ...rest },
    title || actions
      ? h(
          "header",
          { className: "tk-card__header" },
          h(
            "div",
            { className: "tk-card__heading" },
            title ? h("h3", { className: "tk-card__title" }, title) : null,
            subtitle ? h("p", { className: "tk-card__subtitle" }, subtitle) : null,
          ),
          actions ? h("div", { className: "tk-card__actions" }, actions) : null,
        )
      : null,
    h("div", { className: "tk-card__body" }, children),
    footer ? h("footer", { className: "tk-card__footer" }, footer) : null,
  );
}

/**
 * KPI stat. `trend` is "up" | "down" | "neutral" and colours `delta`;
 * the arrow is drawn with a logical-safe glyph, not a flipped icon font.
 */
export function Stat({ label, value, delta, trend = "neutral", hint, className, ...rest }) {
  const arrow = trend === "up" ? "▲" : trend === "down" ? "▼" : "●";
  return h(
    "div",
    { className: classNames("tk-stat", className), ...rest },
    h("span", { className: "tk-stat__label" }, label),
    h("span", { className: "tk-stat__value" }, value),
    delta
      ? h(
          "span",
          { className: classNames("tk-stat__delta", `tk-stat__delta--${trend}`) },
          h("span", { "aria-hidden": "true" }, arrow),
          " ",
          delta,
        )
      : null,
    hint ? h("span", { className: "tk-stat__hint" }, hint) : null,
  );
}

/**
 * Form field wrapper: label, control, hint and error message.
 * Pass the input/select/textarea as children; give it the same `id`
 * as `htmlFor` so the label is programmatically associated.
 */
export function FormField({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  className,
  children,
  ...rest
}) {
  return h(
    "div",
    { className: classNames("tk-field", error && "tk-field--error", className), ...rest },
    label
      ? h(
          "label",
          { className: "tk-field__label", htmlFor },
          label,
          required ? h("span", { className: "tk-field__required", "aria-hidden": "true" }, " *") : null,
        )
      : null,
    children,
    error
      ? h("p", { className: "tk-field__error", role: "alert" }, error)
      : hint
        ? h("p", { className: "tk-field__hint" }, hint)
        : null,
  );
}

/**
 * RTL-safe data table.
 *
 * columns: [{ key, header, align?: "start"|"center"|"end", render?: (row) => node }]
 * rows: array of objects. `rowKey` is a key name or (row, index) => key.
 * Numeric columns should use align: "end" so they sit at the reading end
 * in both directions.
 */
export function DataTable({
  columns = [],
  rows = [],
  caption,
  emptyMessage = "لا توجد بيانات",
  rowKey = "id",
  className,
  ...rest
}) {
  const keyFor = (row, index) =>
    typeof rowKey === "function" ? rowKey(row, index) : (row?.[rowKey] ?? index);

  return h(
    "div",
    { className: classNames("tk-table-wrap", className), ...rest },
    h(
      "table",
      { className: "tk-table" },
      caption ? h("caption", { className: "tk-table__caption" }, caption) : null,
      h(
        "thead",
        null,
        h(
          "tr",
          null,
          columns.map((col) =>
            h(
              "th",
              {
                key: col.key,
                scope: "col",
                className: col.align ? `tk-align-${col.align}` : undefined,
              },
              col.header,
            ),
          ),
        ),
      ),
      h(
        "tbody",
        null,
        rows.length === 0
          ? h(
              "tr",
              null,
              h(
                "td",
                { colSpan: Math.max(columns.length, 1), className: "tk-table__empty" },
                emptyMessage,
              ),
            )
          : rows.map((row, index) =>
              h(
                "tr",
                { key: keyFor(row, index) },
                columns.map((col) =>
                  h(
                    "td",
                    {
                      key: col.key,
                      className: col.align ? `tk-align-${col.align}` : undefined,
                    },
                    col.render ? col.render(row, index) : (row?.[col.key] ?? "—"),
                  ),
                ),
              ),
            ),
      ),
    ),
  );
}

/** Small status pill. Tones: neutral | primary | success | warning | danger | info. */
export function Badge({ tone = "neutral", className, children, ...rest }) {
  return h(
    "span",
    { className: classNames("tk-badge", `tk-badge--${tone}`, className), ...rest },
    children,
  );
}

/** Inline alert. Tones: info | success | warning | danger. */
export function Alert({ tone = "info", title, className, children, ...rest }) {
  return h(
    "div",
    {
      role: tone === "danger" ? "alert" : "status",
      className: classNames("tk-alert", `tk-alert--${tone}`, className),
      ...rest,
    },
    title ? h("strong", { className: "tk-alert__title" }, title) : null,
    children ? h("div", { className: "tk-alert__body" }, children) : null,
  );
}

/** Empty state with optional call to action. */
export function EmptyState({ title, description, action, className, ...rest }) {
  return h(
    "div",
    { className: classNames("tk-empty", className), ...rest },
    h("div", { className: "tk-empty__mark", "aria-hidden": "true" }, "◇"),
    title ? h("h3", { className: "tk-empty__title" }, title) : null,
    description ? h("p", { className: "tk-empty__description" }, description) : null,
    action ? h("div", { className: "tk-empty__action" }, action) : null,
  );
}
