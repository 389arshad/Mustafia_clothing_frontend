// src/screens/GarmentDetailScreen.jsx
// Detail page for one saree / suit coming from the backend, plus its matching products.
//
// Props
//   garment          the product the user clicked (mapped product, must have `id`; `category` preferred)
//   category         optional override, e.g. "sarees" | "suits"  (use with productId for deep links / router)
//   productId        optional override of garment.id
//   onNavigateHome, onNavigateCollection, onOpenBookingModal   same as before
import { useEffect, useMemo, useState } from "react";
import { useProduct } from "../hooks/useProduct";
import { useMatchingProducts } from "../hooks/useMatchingProducts";
import { useSuitParts } from "../hooks/useSuitParts";

const WHATSAPP_NUMBER = "919691522234";

const CATEGORY_LABELS = {
  sarees: "साड़ी",
  suits: "सूट",
  "suit-pieces": "सूट पीस",
  dupattas: "दुपट्टा",
  bras: "ब्रा",
  panties: "पैंटीज़",
};

const labelFor = (category) => CATEGORY_LABELS[category] || "परिधान";

// main image first, then any extra images the API may send; de-duplicated
function getGallery(p) {
  if (!p) return [];
  const extra = [
    ...(Array.isArray(p.images) ? p.images : []),
    ...(Array.isArray(p.galleryImages) ? p.galleryImages : []),
  ];
  const list = [p.mainImage, ...extra]
    .map((x) => (typeof x === "string" ? x : x?.image || x?.url))
    .filter(Boolean);
  return [...new Set(list)];
}

/* ---------------- small pieces ---------------- */

function DetailSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 w-full animate-pulse"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        <div className="lg:col-span-7 aspect-[4/5] rounded-2xl bg-[#dcf5d6]" />
        <div className="lg:col-span-5 space-y-5">
          <div className="h-6 w-1/3 rounded-full bg-[#dcf5d6]" />
          <div className="h-9 w-3/4 rounded bg-[#dcf5d6]" />
          <div className="h-40 rounded-2xl bg-[#dcf5d6]" />
          <div className="h-48 rounded-2xl bg-[#dcf5d6]" />
        </div>
      </div>
    </div>
  );
}

function MatchingSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col bg-white rounded-2xl p-3.5 border border-[#bdcbb5]/30 animate-pulse"
    >
      <div className="w-full aspect-[4/5] rounded-xl bg-[#dcf5d6]" />
      <div className="mt-4 space-y-3">
        <div className="h-4 w-3/4 rounded bg-[#dcf5d6]" />
        <div className="h-9 w-full rounded-lg bg-[#dcf5d6]" />
      </div>
    </div>
  );
}

function MatchingCard({ product, parentName, onZoom }) {
  const details = [
    product.productNumber && `कोड: ${product.productNumber}`,
    product.colorName && `रंग: ${product.colorName}`,
    product.size && `साइज़: ${product.size}`,
  ].filter(Boolean);

  const whatsappText = encodeURIComponent(
    `नमस्ते, मुझे '${parentName}' के साथ मैचिंग कपड़े के विषय में जानना है।` +
      (details.length ? `\n${details.join(", ")}` : ""),
  );

  return (
    <div className="flex flex-col bg-white rounded-2xl p-3.5 sm:p-4 shadow-xs hover:shadow-xl transition-all duration-300 border border-[#bdcbb5]/30">
      <button
        type="button"
        onClick={() => onZoom(product)}
        aria-label="बड़ा करके देखें"
        className="group relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#dcf5d6] cursor-zoom-in"
      >
        <img
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          alt={
            product.colorName
              ? `मैचिंग कपड़ा - ${product.colorName}`
              : "मैचिंग कपड़ा"
          }
          src={product.mainImage}
          loading="lazy"
          onError={(e) => (e.currentTarget.style.visibility = "hidden")}
        />
      </button>

      <div className="flex flex-col mt-4 px-1 pb-1 flex-1 justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            {product.colorHex && (
              <span
                className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                style={{ backgroundColor: product.colorHex }}
              />
            )}
            <span className="font-headline-sm text-[#0c200d] font-bold text-[17px] line-clamp-1">
              {product.colorName || "मैचिंग कपड़ा"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {product.size && (
              <span className="px-2.5 py-1 rounded-full bg-[#e1fbdc] text-[#1e502f] font-semibold">
                साइज़: {product.size}
              </span>
            )}
            {product.productNumber && (
              <span className="px-2.5 py-1 rounded-full bg-[#f0f9ed] text-[#48624b] font-medium">
                कोड: {product.productNumber}
              </span>
            )}
          </div>
        </div>

        <a
          className="w-full py-2.5 rounded-lg bg-[#e1fbdc]/60 text-[#48624b] hover:text-[#006c00] hover:bg-[#dcf5d6] font-label-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="material-symbols-outlined text-[16px]">chat</span>
          <span>व्हाट्सएप पूछताछ</span>
        </a>
      </div>
    </div>
  );
}

// Parts of a suit (kurti / salwar / dupatta ...) from GET /api/suits/{id}/parts
function SuitPartsSection({ suitId }) {
  const { items, status, retry } = useSuitParts(suitId);
  const [zoom, setZoom] = useState(null); // { image, name }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-2 w-full">
      <div className="p-5 sm:p-6 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/40 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline-md text-[#0c200d] font-bold text-[22px] sm:text-[26px] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006c00] text-[24px]">
              checkroom
            </span>
            <span>सूट के हिस्से</span>
          </h2>
          <p className="font-body-md text-[#3e4a39] text-sm sm:text-base">
            इस सूट के साथ मिलने वाले सभी हिस्से
          </p>
        </div>

        {status === "loading" && (
          <div
            aria-hidden="true"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 animate-pulse"
          >
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="aspect-[4/5] rounded-xl bg-[#dcf5d6]" />
            ))}
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 text-center py-6"
          >
            <span className="material-symbols-outlined text-[32px] text-[#b3261e]">
              cloud_off
            </span>
            <p className="font-body-sm text-[#3e4a39]">
              सूट के हिस्से लोड नहीं हो सके।
            </p>
            <button
              type="button"
              onClick={retry}
              className="px-5 py-2 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800] transition-colors"
            >
              पुनः प्रयास करें
            </button>
          </div>
        )}

        {status === "empty" && (
          <p className="font-body-sm text-[#3e4a39] py-4">
            इस सूट के हिस्से अभी उपलब्ध नहीं हैं।
          </p>
        )}

        {status === "success" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((part) => (
              <figure key={part.id} className="flex flex-col gap-2 m-0">
                <button
                  type="button"
                  disabled={!part.image}
                  onClick={() =>
                    part.image &&
                    setZoom({ image: part.image, name: part.name })
                  }
                  aria-label={
                    part.name
                      ? `${part.name} बड़ा करके देखें`
                      : "बड़ा करके देखें"
                  }
                  className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#dcf5d6] border border-[#bdcbb5]/40 enabled:cursor-zoom-in"
                >
                  {part.image ? (
                    <img
                      className="w-full h-full object-cover"
                      src={part.image}
                      alt={part.name || "सूट का हिस्सा"}
                      loading="lazy"
                      onError={(e) =>
                        (e.currentTarget.style.visibility = "hidden")
                      }
                    />
                  ) : (
                    <span className="material-symbols-outlined text-[40px] text-[#48624b]/50 absolute inset-0 flex items-center justify-center">
                      image
                    </span>
                  )}
                </button>
                {(part.name || part.colorName) && (
                  <figcaption className="px-1">
                    {part.name && (
                      <span className="block font-label-md text-[#0c200d] font-semibold">
                        {part.name}
                      </span>
                    )}
                    {part.colorName && (
                      <span className="block font-label-sm text-[#48624b] text-xs">
                        {part.colorName}
                      </span>
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </div>

      {zoom && (
        <div
          className="fixed inset-0 z-50 bg-[#213521]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoom(null)}
          role="dialog"
          aria-label={zoom.name || "सूट का हिस्सा"}
        >
          <button
            onClick={() => setZoom(null)}
            aria-label="बंद करें"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center text-[#0c200d] hover:bg-[#dcf5d6]"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
          <img
            src={zoom.image}
            alt={zoom.name || "सूट का हिस्सा"}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}

function MatchingSection({ category, productId, parentName }) {
  const { items, status, error, retry } = useMatchingProducts(
    category,
    productId,
  );
  const [zoom, setZoom] = useState(null); // matching item shown full-size

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16 w-full">
      <div className="flex flex-col gap-1 mb-8">
        <h2 className="font-headline-lg text-[#0c200d] font-bold text-[24px] sm:text-[30px]">
          मैचिंग कुर्ती अन्य रंग में
        </h2>
        <p className="font-body-md text-[#3e4a39] text-sm sm:text-base">
          इस {labelFor(category)} के साथ जोड़ी जाने वाली मैचिंग चीज़ें
        </p>
      </div>

      {status === "loading" && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: 4 }, (_, i) => (
            <MatchingSkeleton key={i} />
          ))}
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 text-center p-8 rounded-2xl bg-white border border-[#bdcbb5]/40"
        >
          <span className="material-symbols-outlined text-[32px] text-[#b3261e]">
            cloud_off
          </span>
          <p className="font-body-sm text-[#3e4a39]">
            मैचिंग उत्पाद लोड नहीं हो सके।
          </p>
          {error?.message && (
            <p className="font-body-sm text-xs text-[#48624b]">
              {error.message}
            </p>
          )}
          <button
            type="button"
            onClick={retry}
            className="px-5 py-2 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800] transition-colors"
          >
            पुनः प्रयास करें
          </button>
        </div>
      )}

      {status === "empty" && (
        <div className="flex flex-col items-center gap-2 text-center p-8 rounded-2xl bg-white border border-[#bdcbb5]/40">
          <span className="material-symbols-outlined text-[36px] text-[#48624b]">
            inventory_2
          </span>
          <p className="font-body-sm text-[#3e4a39]">
            इस {labelFor(category)} के लिए अभी कोई मैचिंग उत्पाद नहीं जुड़ा है।
          </p>
        </div>
      )}

      {status === "success" && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((p) => (
            <MatchingCard
              key={p.id}
              product={p}
              parentName={parentName}
              onZoom={setZoom}
            />
          ))}
        </div>
      )}

      {zoom && (
        <div
          className="fixed inset-0 z-50 bg-[#213521]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoom(null)}
          role="dialog"
          aria-label="मैचिंग कपड़ा"
        >
          <button
            onClick={() => setZoom(null)}
            aria-label="बंद करें"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center text-[#0c200d] hover:bg-[#dcf5d6]"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
          <img
            src={zoom.mainImage}
            alt="मैचिंग कपड़ा"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}

/* ---------------- screen ---------------- */

export const GarmentDetailScreen = ({
  garment,
  category: categoryProp,
  productId: productIdProp,
  onNavigateHome,
  onNavigateCollection,
  onOpenBookingModal,
}) => {
  const category = categoryProp ?? garment?.category;
  const productId = productIdProp ?? garment?.id;

  const { product, status, error, retry } = useProduct(
    category,
    productId,
    garment,
  );

  const [activeImage, setActiveImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  // new product opened (e.g. from the matching list): start at the top with the first image
  useEffect(() => {
    setActiveImage(0);
    setZoomOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [category, productId]);

  const gallery = useMemo(() => getGallery(product), [product]);
  const typeLabel = labelFor(category);

  if (status === "loading") return <DetailSkeleton />;

  if (status === "error" || !product) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-3">
        <span className="material-symbols-outlined text-[52px] text-[#b3261e]">
          cloud_off
        </span>
        <h2 className="font-headline-md text-[#0c200d] font-bold text-[22px]">
          विवरण लोड नहीं हो सका
        </h2>
        <p className="font-body-md text-[#3e4a39]">
          {error?.message || "कृपया पुनः प्रयास करें।"}
        </p>
        <div className="flex gap-3 mt-3">
          <button
            type="button"
            onClick={retry}
            className="px-6 py-2.5 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800] transition-colors"
          >
            पुनः प्रयास करें
          </button>
          <button
            type="button"
            onClick={onNavigateCollection}
            className="px-6 py-2.5 rounded-lg bg-[#dcf5d6] text-[#0c200d] font-label-md font-semibold hover:bg-[#b8f0c2] transition-colors"
          >
            संग्रह पर लौटें
          </button>
        </div>
      </div>
    );
  }

  const colors = product.colors || [];
  const mainColor = colors[0];
  // all colours this product comes in (availableColor from the backend); fall back to its own colour
  const shownColors = product.availableColors?.length
    ? product.availableColors
    : colors;
  const displayImage = gallery[activeImage] || gallery[0];

  const specs = [
    { label: "प्रकार", value: typeLabel },
    { label: "कपड़ा", value: product.fabric },
    { label: "रंग", value: mainColor?.name },
  ].filter((s) => s.value);

  const whatsappText = encodeURIComponent(
    `नमस्ते, मुझे '${product.name}'${mainColor ? ` (${mainColor.name})` : ""} के विषय में विस्तृत जानकारी चाहिए।`,
  );

  return (
    <div className="flex flex-col w-full bg-[#ebffe5]">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-2 w-full">
        <nav className="flex items-center gap-2 text-[#3e4a39] font-label-md text-xs sm:text-sm">
          <button
            onClick={onNavigateHome}
            className="hover:text-[#006c00] transition-colors cursor-pointer"
          >
            होम
          </button>
          <span className="text-[#bdcbb5]">/</span>
          <button
            onClick={onNavigateCollection}
            className="hover:text-[#006c00] transition-colors cursor-pointer"
          >
            संग्रह
          </button>
          <span className="text-[#bdcbb5]">/</span>
          <span className="text-[#006c00] font-semibold truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </nav>
      </div>

      {/* Main split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            <div className="relative w-full rounded-2xl overflow-hidden bg-[#dcf5d6] shadow-sm aspect-[4/5] flex items-center justify-center border border-[#bdcbb5]/40 group">
              {displayImage ? (
                <img
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  alt={product.name}
                  src={displayImage}
                  onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                />
              ) : (
                <span className="material-symbols-outlined text-[64px] text-[#48624b]/50">
                  image
                </span>
              )}

              {product.badge && (
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/95 text-[#006c00] font-label-md text-xs sm:text-sm font-semibold shadow-xs">
                  {product.badge}
                </span>
              )}
              {product.discountBadge && (
                <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-amber-500 text-white text-xs font-bold shadow-xs">
                  {product.discountBadge}
                </span>
              )}

              {displayImage && (
                <button
                  onClick={() => setZoomOpen(true)}
                  className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md flex items-center gap-1.5 text-[#0c200d] hover:text-[#006c00] hover:bg-[#e1fbdc] transition-all font-label-md text-xs sm:text-sm font-semibold cursor-pointer border border-[#bdcbb5]/40"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    loupe
                  </span>
                  <span>बड़ा करके देखें</span>
                </button>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    onClick={() => setActiveImage(idx)}
                    aria-label={`फ़ोटो ${idx + 1}`}
                    className={`flex-shrink-0 w-20 sm:w-24 h-28 sm:h-32 rounded-xl overflow-hidden bg-white shadow-xs p-1 transition-all focus:outline-none border ${
                      activeImage === idx
                        ? "ring-2 ring-[#006c00] border-[#006c00]"
                        : "opacity-70 hover:opacity-100 border-[#bdcbb5]/40"
                    }`}
                  >
                    <img
                      className="w-full h-full object-cover rounded-lg"
                      alt=""
                      src={src}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="self-start font-label-sm bg-[#b8f0c2] text-[#00210c] px-3 py-1 rounded-full font-bold text-xs">
                {typeLabel}
              </span>
              <h1 className="font-headline-lg text-[#0c200d] font-bold text-[26px] sm:text-[32px] mt-1">
                {product.name}
              </h1>
              {product.fabric && (
                <p className="font-body-md text-[#48624b] text-[15px]">
                  {product.fabric}
                </p>
              )}
            </div>

            {shownColors.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/40 flex flex-col gap-3">
                <span className="font-label-sm text-[#48624b] font-semibold">
                  उपलब्ध रंग
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {shownColors.map((c) => (
                    <span
                      key={`${c.name}-${c.hex}`}
                      className={`inline-flex items-center gap-2 py-1.5 rounded-full bg-[#e1fbdc] text-[#0c200d] text-sm font-medium ${c.hex ? "pl-1.5 pr-3.5" : "px-3.5"}`}
                    >
                      {c.hex && (
                        <span
                          className="w-6 h-6 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                        />
                      )}
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="p-5 sm:p-6 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/40 flex flex-col gap-4">
              <h3 className="font-headline-sm text-[#0c200d] font-bold text-[18px] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#006c00] text-[20px]">
                  texture
                </span>
                <span>कपड़े का विवरण</span>
              </h3>

              {product.description && (
                <p className="font-body-md text-[#3e4a39] text-sm sm:text-base leading-relaxed">
                  {product.description}
                </p>
              )}

              {specs.length > 0 && (
                <dl className="grid grid-cols-2 gap-3">
                  {specs.map((s) => (
                    <div
                      key={s.label}
                      className="p-3 rounded-xl bg-[#f7fcf5] border border-[#bdcbb5]/30"
                    >
                      <dt className="font-label-sm text-[#48624b] text-xs">
                        {s.label}
                      </dt>
                      <dd className="font-body-md text-[#0c200d] font-semibold text-sm mt-0.5">
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {Array.isArray(product.sizes) && product.sizes.length > 0 && (
                <div>
                  <span className="font-label-sm text-[#48624b] font-semibold block mb-1.5">
                    उपलब्ध आकार
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#f0f9ed] text-[#2c3d28] border border-[#bdcbb5]/40"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {Array.isArray(product.detailedPoints) &&
                product.detailedPoints.length > 0 && (
                  <ul className="space-y-1.5 text-sm text-[#3e4a39]">
                    {product.detailedPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#006c00] font-bold">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
            </div>

            {/* Actions */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/40 flex flex-col gap-3.5">
              <span className="font-label-sm text-[#48624b] font-semibold">
                व्यक्तिगत परामर्श एवं दुकान सेवा
              </span>

              <a
                className="w-full bg-[#006c00] hover:bg-[#008800] text-white py-3.5 px-6 rounded-xl flex items-center justify-center gap-3 font-label-lg font-semibold transition-all shadow-sm active:scale-[0.98]"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[22px]">
                  chat
                </span>
                <span>व्हाट्सएप पर पूछताछ करें</span>
              </a>

              <button
                onClick={() =>
                  onOpenBookingModal?.(
                    `${product.name}${mainColor ? ` (${mainColor.name})` : ""}`,
                  )
                }
                className="w-full bg-[#dcf5d6] hover:bg-[#b8f0c2] text-[#0c200d] py-3.5 px-6 rounded-xl flex items-center justify-center gap-3 font-label-lg font-semibold transition-all active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[20px] text-[#006c00]">
                  storefront
                </span>
                <span>दुकान पर आएं</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Parts of this suit (suits only), right below the details */}
      {category === "suits" && <SuitPartsSection suitId={productId} />}

      {/* Matching products */}
      <MatchingSection
        category={category}
        productId={productId}
        parentName={product.name}
      />

      {/* Image zoom */}
      {zoomOpen && displayImage && (
        <div
          className="fixed inset-0 z-50 bg-[#213521]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-label={product.name}
        >
          <button
            onClick={() => setZoomOpen(false)}
            aria-label="बंद करें"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center text-[#0c200d] hover:bg-[#dcf5d6]"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
          <img
            src={displayImage}
            alt={product.name}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
