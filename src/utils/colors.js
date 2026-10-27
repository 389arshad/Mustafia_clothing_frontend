// src/utils/colors.js

// Accepts "#FF0000", "ff0000", "#f00" ... returns "#ff0000", or "" if invalid.
export function normalizeHex(value) {
  let s = String(value ?? "").trim().toLowerCase();
  if (!s) return "";
  if (s[0] !== "#") s = `#${s}`;
  if (/^#[0-9a-f]{3}$/.test(s)) s = "#" + [...s.slice(1)].map((c) => c + c).join("");
  return /^#[0-9a-f]{6}$/.test(s) ? s : "";
}

// Unique colours (by hex) from a list of mapped products, in first-seen order.
// -> [{ hex, name, count }]
export function getUniqueColors(products = []) {
  const map = new Map();
  for (const p of products) {
    if (!p?.colorHex) continue;
    const entry = map.get(p.colorHex);
    if (entry) entry.count += 1;
    else map.set(p.colorHex, { hex: p.colorHex, name: p.colors?.[0]?.name || p.colorHex, count: 1 });
  }
  return [...map.values()];
}
