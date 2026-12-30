import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactElement,
  ReactNode,
} from "react";

/* ---------- Utilities ---------- */

export type DigitSystem = "latn" | "arab";
export type Direction = "rtl" | "ltr";

export function toArabicDigits(value: string | number): string;
export function toLatinDigits(value: string | number): string;
export function dirForLocale(locale?: string): Direction;

export interface FormatNumberOptions {
  locale?: string;
  digits?: DigitSystem;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  notation?: "standard" | "scientific" | "engineering" | "compact";
}
export function formatNumber(value: number, options?: FormatNumberOptions): string;

export interface FormatMoneyOptions {
  locale?: string;
  digits?: DigitSystem;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  currencyDisplay?: "symbol" | "narrowSymbol" | "code" | "name";
}
export function formatMoney(
  amount: number,
  currency?: "ILS" | "JOD" | "USD" | (string & {}),
  options?: FormatMoneyOptions,
): string;

export function formatPhonePS(input: string | number | null | undefined): string;

export interface ArabicPluralForms {
  zero?: string;
  one?: string;
  two?: string;
  few?: string;
  many?: string;
  other?: string;
}
export function pluralizeArabic(count: number, forms: ArabicPluralForms): string;

export function relativeTimeArabic(
  date: Date | number | string,
  now?: Date | number | string,
  options?: { digits?: DigitSystem; locale?: string },
): string;

export function classNames(...parts: Array<string | false | null | undefined>): string;

/* ---------- Components ---------- */

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children?: ReactNode;
}
export declare function Button(props: ButtonProps): ReactElement;

export interface CardProps extends HTMLAttributes<HTMLElement> {
  title?: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}
export declare function Card(props: CardProps): ReactElement;

export interface StatProps extends HTMLAttributes<HTMLDivElement> {
  label: ReactNode;
  value: ReactNode;
  delta?: ReactNode;
  trend?: "up" | "down" | "neutral";
  hint?: ReactNode;
}
export declare function Stat(props: StatProps): ReactElement;

export interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
  label?: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  children?: ReactNode;
}
export declare function FormField(props: FormFieldProps): ReactElement;

export interface DataTableColumn<Row = Record<string, unknown>> {
  key: string;
  header: ReactNode;
  align?: "start" | "center" | "end";
  render?: (row: Row, index: number) => ReactNode;
}
export interface DataTableProps<Row = Record<string, unknown>>
  extends HTMLAttributes<HTMLDivElement> {
  columns: Array<DataTableColumn<Row>>;
  rows: Row[];
  caption?: ReactNode;
  emptyMessage?: ReactNode;
  rowKey?: string | ((row: Row, index: number) => string | number);
}
export declare function DataTable<Row = Record<string, unknown>>(
  props: DataTableProps<Row>,
): ReactElement;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "primary" | "success" | "warning" | "danger" | "info";
  children?: ReactNode;
}
export declare function Badge(props: BadgeProps): ReactElement;

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "info" | "success" | "warning" | "danger";
  title?: ReactNode;
  children?: ReactNode;
}
export declare function Alert(props: AlertProps): ReactElement;

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}
export declare function EmptyState(props: EmptyStateProps): ReactElement;
