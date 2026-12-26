import { profile } from "./data/profile";

// All pricing is computed once at build time. A visitor's word never enters the ledger.
const { items, locale, currency, receipt, sign, menu } = profile.business;
const money = new Intl.NumberFormat(locale, { style: "currency", currency });
const digits = money.resolvedOptions().maximumFractionDigits ?? 2;
const amount = new Intl.NumberFormat(locale, {
  minimumFractionDigits: digits,
  maximumFractionDigits: digits,
});
const short = new Intl.NumberFormat(locale, { maximumFractionDigits: digits });
const scale = 10 ** digits;
const ordered = items.filter((row) => row.receipt !== undefined);
const visible = items.filter((row) => !row.hideOnMenu);
if (
  !ordered.length ||
  !visible.length ||
  !receipt.address.length ||
  [
    ...Object.values(sign),
    ...Object.values(menu),
    ...receipt.address,
    receipt.reference,
    receipt.time,
    receipt.total,
    receipt.thanks,
  ].some((value) => !value.trim())
)
  throw Error(
    "Supply the sign, menu and receipt copy, one visible item and one receipt item.",
  );
for (const row of items) {
  const minor = row.price * scale;
  if (
    !row.name.trim() ||
    row.receipt?.trim() === "" ||
    !Number.isSafeInteger(Math.round(minor)) ||
    row.price < 0 ||
    Math.abs(minor - Math.round(minor)) > 0.00001
  )
    throw Error("Check the name and " + currency + " price for " + row.name);
}
const sum = ordered.reduce((n, item) => n + Math.round(item.price * scale), 0);
if (!Number.isSafeInteger(sum)) throw Error("The receipt total is too large.");
export const print = {
  menu: visible.map(({ name, price }) => ({
    name,
    value: short.format(price),
  })),
  rows: ordered.map(({ receipt, price }) => ({
    name: receipt,
    value: amount.format(price),
  })),
  total: money.format(sum / scale),
};
