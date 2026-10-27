// src/components/SareeCollection.jsx
// Colour strip (रंग पट्टी) + product grid for the API-driven saree AND suit lists.
// Pass `labels` to change the wording (see SUIT_LABELS in CollectionScreen).

/* ---------------- colour strip ---------------- */

export function SareeColorStrip({ status, colors, selectedColor, onSelect, onRetry }) {
  const loading = status === "loading" || status === "idle";

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="font-label-sm text-[#48624b] whitespace-nowrap font-semibold">रंग पट्टी:</span>

      {loading && (
        <div className="flex items-center gap-2.5" aria-label="रंग लोड हो रहे हैं">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className="w-6 h-6 rounded-full bg-[#dcf5d6] animate-pulse" />
          ))}
        </div>
      )}

      {status === "error" && (
        <span role="alert" className="flex items-center gap-2 text-xs text-[#b3261e]">
          रंग लोड नहीं हो सके
          <button type="button" onClick={onRetry} className="underline font-semibold text-[#006c00]">
            पुनः प्रयास करें
          </button>
        </span>
      )}

      {(status === "success" || status === "partial") && (
        <>
          <button
            type="button"
            onClick={() => onSelect("all")}
            className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
              selectedColor === "all" ? "bg-[#006c00] text-white" : "bg-[#dcf5d6] text-[#006c00]"
            }`}
          >
            सभी
          </button>

          {colors.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => onSelect(c.hex)}
              title={`${c.name} (${c.count})`}
              aria-label={c.name}
              aria-pressed={selectedColor === c.hex}
              className={`relative w-6 h-6 rounded-full border border-black/10 transition-transform hover:scale-110 shadow-xs ${
                selectedColor === c.hex ? "ring-2 ring-[#006c00] ring-offset-2" : ""
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}

          {status === "partial" && (
            <button type="button" onClick={onRetry} className="text-xs underline font-semibold text-[#006c00]">
              और रंग लोड करें
            </button>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------- grid ---------------- */

function SkeletonCard() {
  return (
    <div aria-hidden="true" className="flex flex-col bg-white rounded-2xl p-3.5 sm:p-4 border border-[#bdcbb5]/30 animate-pulse">
      <div className="w-full aspect-[4/5] rounded-xl bg-[#dcf5d6]" />
      <div className="mt-4 space-y-3">
        <div className="h-4 w-3/4 rounded bg-[#dcf5d6]" />
        <div className="h-3 w-full rounded bg-[#dcf5d6]" />
        <div className="h-9 w-full rounded-lg bg-[#dcf5d6]" />
      </div>
    </div>
  );
}

function SareeCard({ product, onOpen }) {
  const whatsappText = encodeURIComponent(`नमस्ते, मैं '${product.name}' के विषय में जानना चाहती/चाहता हूँ।`);

  return (
    <div className="group flex flex-col bg-white rounded-2xl p-3.5 sm:p-4 shadow-xs hover:shadow-xl transition-all duration-300 border border-[#bdcbb5]/30">
      <div
        onClick={() => onOpen(product)}
        className="cursor-pointer relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#dcf5d6]"
      >
        {product.mainImage && (
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            alt={product.name}
            src={product.mainImage}
            loading="lazy"
            onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          />
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-[#006c00] font-label-sm font-semibold shadow-xs">
            {product.badge}
          </span>
          {product.discountBadge && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold">
              {product.discountBadge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col mt-4 px-1 pb-1 flex-1 justify-between">
        <div  className="cursor-pointer"
            onClick={() => onOpen(product)}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-label-sm text-[#48624b] text-[11px] line-clamp-1">{product.fabric}</span>
            <div className="flex items-center gap-1.5" title="उपलब्ध रंग">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3 h-3 rounded-full border border-black/15 shadow-xs"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <h3
            className="font-headline-sm text-[#0c200d] font-bold text-[19px] mt-1 group-hover:text-[#006c00] transition-colors line-clamp-1"
          >
            {product.name}
          </h3>
          <p className="font-body-sm text-[#3e4a39] line-clamp-2 mt-1.5 leading-relaxed text-[13px]">
            {product.description}
          </p>
        </div>

        <div className="flex flex-col gap-2 mt-5 pt-3 border-t border-[#bdcbb5]/30">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="w-full py-2.5 rounded-lg bg-[#dcf5d6] text-[#0c200d] hover:bg-[#b8f0c2] hover:text-[#00210c] transition-colors font-label-md font-semibold flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">visibility</span>
            <span>विवरण व रंग देखें</span>
          </button>
          <a
            className="w-full py-2 rounded-lg bg-[#e1fbdc]/60 text-[#48624b] hover:text-[#006c00] font-label-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
            href={`https://wa.me/919691522234?text=${whatsappText}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[16px]">chat</span>
            <span>व्हाट्सएप पूछताछ</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function Message({ icon, title, text, children }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-[#bdcbb5]/30 p-8">
      <span className="material-symbols-outlined text-[52px] text-[#48624b] mb-3">{icon}</span>
      <h4 className="font-headline-md text-[#0c200d] font-bold text-[22px]">{title}</h4>
      {text && <p className="font-body-md text-[#3e4a39] max-w-md mt-1">{text}</p>}
      {children}
    </div>
  );
}

const btn =
  "mt-5 px-6 py-2.5 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800] transition-colors shadow-xs";

export const SAREE_LABELS = {
  loadError: "साड़ियाँ लोड नहीं हो सकीं",
  empty: "अभी कोई साड़ी उपलब्ध नहीं है",
  noColorMatch: "इस रंग में कोई साड़ी नहीं मिली",
  partial: "कुछ साड़ियाँ लोड नहीं हो सकीं।",
};

export function SareeGrid({ status, error, products, onOpen, onRetry, onResetFilters, labels = SAREE_LABELS }) {
  if (status === "loading" || status === "idle") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {Array.from({ length: 8 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <div role="alert">
        <Message icon="cloud_off" title={labels.loadError} text={error?.message}>
          <button type="button" onClick={onRetry} className={btn}>
            पुनः प्रयास करें
          </button>
        </Message>
      </div>
    );
  }

  if (status === "empty") {
    return <Message icon="inventory_2" title={labels.empty} text="कृपया बाद में पुनः देखें।" />;
  }

  if (products.length === 0) {
    return (
      <Message icon="inventory_2" title={labels.noColorMatch} text="कृपया दूसरा रंग चुनें या फ़िल्टर हटाएं।">
        <button type="button" onClick={onResetFilters} className={btn}>
          समस्त फ़िल्टर हटाएं
        </button>
      </Message>
    );
  }

  return (
    <>
      {status === "partial" && (
        <div role="alert" className="mb-5 flex flex-wrap items-center gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
          <span>{labels.partial}</span>
          <button type="button" onClick={onRetry} className="underline font-semibold text-[#006c00]">
            पुनः प्रयास करें
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {products.map((p) => (
          <SareeCard key={p.id} product={p} onOpen={onOpen} />
        ))}
      </div>
    </>
  );
}
