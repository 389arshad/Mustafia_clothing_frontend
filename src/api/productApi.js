// src/api/productApi.js
// Public product endpoints + mapping of backend fields -> the shape your UI already uses.
import { apiClient, API_BASE_URL, ApiError, messageFor } from "./apiClient";
import { normalizeHex } from "../utils/colors";

export const CATEGORIES = Object.freeze(["sarees", "suits", "dupattas", "bras", "panties"]);

const CATEGORY_LABELS = {
  sarees: "साड़ियाँ",
  suits: "सूट",
  dupattas: "दुपट्टा संकलन",
  bras: "ब्रा संकलन",
  panties: "पैंटीज़ संकलन",
};

const MAX_PAGE_SIZE = 50;

/* ---------------- helpers ---------------- */

const invalid = () => new ApiError({ type: "invalid_response", message: messageFor("invalid_response") });

function assertCategory(category) {
  if (!CATEGORIES.includes(category)) {
    throw new ApiError({ type: "bad_request", message: messageFor("bad_request") });
  }
}

const clampInt = (value, min, max) => {
  const n = Math.trunc(Number(value));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
};

const str = (v) => (v == null ? "" : String(v).trim());

function safeImageUrl(value) {
  const s = str(value);
  if (!s) return "";
  try {
    const url = new URL(s, API_BASE_URL);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

// ASSUMPTION: `price` = listed price (MRP), `discount` = percent off.
// If your backend stores the final price instead, change only this function.
function buildPricing(priceRaw, discountRaw) {
  const mrp = Number(priceRaw);
  const d = Number(discountRaw);
  if (!Number.isFinite(mrp) || mrp <= 0) return { price: "" };
  if (Number.isFinite(d) && d > 0 && d < 100) {
    return {
      price: inr(Math.round(mrp * (1 - d / 100))),
      originalPrice: inr(mrp),
      discountBadge: `${d}% छूट`,
    };
  }
  return { price: inr(mrp) };
}

/* ---------------- available colours ---------------- */

// `availableColor` from the backend -> [{ name, hex }]  (hex is "" when only a name is sent)
// Accepts: an array of strings ("Red"), an array of objects ({ color, colorHexaCode }),
// a comma-separated string ("Red, Blue"), or hex codes ("#FF0000").
function mapAvailableColors(value) {
  let list = value;
  if (typeof list === "string") list = list.split(/[,|]/);
  if (!Array.isArray(list)) return [];

  const seen = new Set();
  const out = [];
  for (const item of list) {
    let name = "";
    let hex = "";
    if (typeof item === "string") {
      const t = item.trim();
      if (/^#?[0-9a-f]{6}$/i.test(t)) {
        hex = normalizeHex(t);
        name = hex;
      } else {
        name = t;
      }
    } else if (item && typeof item === "object") {
      name = str(item.color ?? item.name ?? item.colorName);
      hex = normalizeHex(item.colorHexaCode ?? item.colorHexacode ?? item.colorHexCode ?? item.hex);
    }
    if (!name && !hex) continue;
    const key = (hex || name).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ name: name || hex, hex });
  }
  return out;
}

/* ---------------- mapper ---------------- */

export function mapProduct(raw, category) {
  if (!raw || raw.id == null || !str(raw.title)) return null;

  const colorHex = normalizeHex(raw.colorHexacode ?? raw.colorHexCode);
  const colorName = str(raw.color);
  const sizes = str(raw.size).split(/[,/]/).map((s) => s.trim()).filter(Boolean);
  const purpose = str(raw.purpose);
  const label = CATEGORY_LABELS[category];

  return {
    id: raw.id,
    category,
    categoryLabel: label,
    name: str(raw.title),
    englishName: str(raw.smallDescription),
    tagline: str(raw.smallDescription),
    badge: str(raw.smallOverlayText) || label,
    fabric: str(raw.fabricType),
    description: str(raw.description),
    productNumber: str(raw.productNumber),
    isFeatured: Boolean(raw.isFeatured),
    colorHex, // normalized "#rrggbb" or "" (used for the colour strip + filtering)
    colors: colorName ? [{ name: colorName, hex: colorHex || "#cccccc" }] : [],
    sizes,
    availableColors: mapAvailableColors(raw.availableColor ?? raw.availableColors),
    detailedPoints: purpose ? [purpose] : undefined,
    // ASSUMPTION: the image URL field is one of these names. Adjust to match your response.
    mainImage: safeImageUrl(raw.imageLink),
    ...buildPricing(raw.price, raw.discount),
  };
}

/* ---------------- endpoints ---------------- */

// Paginated list (used by the sideways-scroll sections and, later, the collection page)
export async function getProductsPage(category, { page = 0, size = 8, sort = "id,desc", signal } = {}) {
  assertCategory(category);
  const safePage = clampInt(page, 0, 100000);
  const { data } = await apiClient.get(`/api/${category}`, {
    params: { page: safePage, size: clampInt(size, 1, MAX_PAGE_SIZE), sort },
    signal,
  });

  if (!data || !Array.isArray(data.content)) throw invalid();

  const totalPages = Number.isFinite(data.totalPages) ? data.totalPages : null;
  const last =
    typeof data.last === "boolean" ? data.last : totalPages !== null ? safePage + 1 >= totalPages : data.content.length === 0;

  return {
    items: data.content.map((p) => mapProduct(p, category)).filter(Boolean),
    page: safePage,
    totalPages,
    totalElements: Number.isFinite(data.totalElements) ? data.totalElements : null,
    last,
  };
}

// All featured products of a category (not paginated by the backend)
export async function getFeaturedProducts(category, { signal } = {}) {
  assertCategory(category);
  const { data } = await apiClient.get("/api/products/featured", { params: { category }, signal });
  const list = Array.isArray(data) ? data : Array.isArray(data?.content) ? data.content : null;
  if (!list) throw invalid();
  return list.map((p) => mapProduct(p, category)).filter(Boolean);
}

// One product by id (used by the detail screen)
export async function getProductById(category, id, { signal } = {}) {
  assertCategory(category);
  const safeId = Number(id);
  if (!Number.isInteger(safeId) || safeId < 0) {
    throw new ApiError({ type: "bad_request", message: messageFor("bad_request") });
  }
  const { data } = await apiClient.get(`/api/${category}/${safeId}`, { signal });
  const product = mapProduct(data, category);
  if (!product) throw invalid();
  return product;
}

// Matching products of a parent product: GET /api/{category}/{productId}/matching
// Response: [{ id, productNumber, imageLink, size, color, colorHexaCode }]
// (these items have no title, so they use their own mapper instead of mapProduct)
function mapMatchingItem(raw) {
  if (!raw || raw.id == null) return null;
  const mainImage = safeImageUrl(raw.imageLink);
  if (!mainImage) return null;
  const colorHex = normalizeHex(raw.colorHexaCode ?? raw.colorHexacode ?? raw.colorHexCode);
  const colorName = str(raw.color);
  return {
    id: raw.id,
    productNumber: str(raw.productNumber),
    mainImage,
    size: str(raw.size),
    colorName,
    colorHex,
    colors: colorName || colorHex ? [{ name: colorName || colorHex, hex: colorHex || "#cccccc" }] : [],
  };
}

export async function getMatchingProducts(category, id, { signal } = {}) {
  assertCategory(category);
  const safeId = Number(id);
  if (!Number.isInteger(safeId) || safeId < 0) {
    throw new ApiError({ type: "bad_request", message: messageFor("bad_request") });
  }
  const { data } = await apiClient.get(`/api/${category}/${safeId}/matching`, { signal });
  const list = Array.isArray(data) ? data : Array.isArray(data?.content) ? data.content : null;
  if (!list) throw invalid();
  return list.map(mapMatchingItem).filter(Boolean);
}

// Parts of a suit: GET /api/suits/{suitId}/parts
// Response: [{ id, partType: "SALWAR" | "PAYZAMA" | "DUPATTA" ..., imageLink }]
const PART_LABELS = {
  SALWAR: "सलवार",
  PAYZAMA: "पायजामा",
  PAJAMA: "पायजामा",
  PYJAMA: "पायजामा",
  DUPATTA: "दुपट्टा",
};
const PART_ORDER = ["SALWAR", "PAYZAMA", "PAJAMA", "PYJAMA", "DUPATTA"];

function mapSuitPart(raw) {
  if (!raw || raw.id == null) return null;
  const image = safeImageUrl(raw.imageLink);
  if (!image) return null;
  const type = str(raw.partType).toUpperCase();
  return {
    id: raw.id,
    type,
    name: PART_LABELS[type] || str(raw.partType), // unknown types are shown as sent
    image,
  };
}

export async function getSuitParts(suitId, { signal } = {}) {
  const safeId = Number(suitId);
  if (!Number.isInteger(safeId) || safeId < 0) {
    throw new ApiError({ type: "bad_request", message: messageFor("bad_request") });
  }
  const { data } = await apiClient.get(`/api/suits/${safeId}/parts`, { signal });
  if (!Array.isArray(data)) throw invalid();

  const rank = (t) => {
    const i = PART_ORDER.indexOf(t);
    return i === -1 ? PART_ORDER.length : i;
  };
  return data
    .map(mapSuitPart)
    .filter(Boolean)
    .sort((x, y) => rank(x.type) - rank(y.type) || x.id - y.id);
}
