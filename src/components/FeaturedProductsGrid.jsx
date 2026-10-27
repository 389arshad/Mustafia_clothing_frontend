// src/components/FeaturedProductsGrid.jsx
// Replaces the 4 static cards on the home page: 2 featured sarees + 2 featured suits.
import { useFeaturedProducts } from "../hooks/useFeaturedProducts";

function CardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="w-full flex flex-col bg-[#e1fbdc]/50 rounded-2xl overflow-hidden border border-[#bdcbb5]/30 animate-pulse"
    >
      <div className="aspect-[3/4] bg-[#c8e1c3]" />
      <div className="p-5 sm:p-6 space-y-3">
        <div className="h-5 w-3/4 rounded bg-[#c8e1c3]" />
        <div className="h-3 w-full rounded bg-[#c8e1c3]" />
        <div className="h-3 w-2/3 rounded bg-[#c8e1c3]" />
      </div>
    </div>
  );
}

function ProductCard({ product, onOpen }) {
  const open = () => onOpen?.(product);
  // all colours from the backend's availableColor; fall back to the product's own colour
  const shownColors = product.availableColors?.length ? product.availableColors : product.colors;

  return (
    <div
      onClick={open}
      className="w-full flex flex-col bg-[#e1fbdc]/50 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow group border border-[#bdcbb5]/30 cursor-pointer"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#c8e1c3]">
        {product.mainImage ? (
          <img
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            alt={product.name}
            src={product.mainImage}
            loading="lazy"
            onError={(e) => (e.currentTarget.style.visibility = "hidden")}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#48624b]/50">
            <span className="material-symbols-outlined text-[48px]">image</span>
          </div>
        )}
        <div className="absolute top-3.5 left-3.5">
          <span className="px-3 py-1 rounded-full bg-white/95 font-label-sm text-[#006c00] font-semibold shadow-xs">
            {product.badge}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3 className="font-headline-sm text-[#0c200d] font-semibold text-[20px] line-clamp-2">
            {product.name}
          </h3>
          <p className="font-body-sm text-[#3e4a39] mt-1.5 leading-relaxed line-clamp-3">
            {product.description}
          </p>
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-[#bdcbb5]/30">
          <div className="flex flex-row lg:flex-col gap-2 item-center gap-3">
            {shownColors.length > 0 && (
              <>
                <span className="font-label-sm text-[#48624b]">उपलब्ध रंग</span>
                <div className="flex flex-row flex-wrap items-center gap-1.5">
                  {shownColors.map((c) =>
                    c.hex ? (
                      <span
                        key={`${c.name}-${c.hex}`}
                        title={c.name}
                        className="h-[14px] w-[14px] rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                    ) : (
                      // colour sent as a name only (no hex code): show the name
                      <span
                        key={c.name}
                        className="px-2 py-0.5 rounded-full bg-[#dcf5d6] text-[#1e502f] text-[11px] font-medium"
                      >
                        {c.name}
                      </span>
                    )
                  )}
                </div>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              open();
            }}
            className="inline-flex items-center lg:self-end gap-1.5 text-[#006c00] font-label-md font-semibold hover:underline underline-offset-4"
          >
            <span>विवरण देखें</span>
            <span className="material-symbols-outlined text-[16px]">north_east</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function GroupError({ error, onRetry }) {
  return (
    <div
      role="alert"
      className="w-full md:col-span-2 flex flex-col items-center justify-center gap-3 text-center p-8 rounded-2xl bg-white border border-[#bdcbb5]/40"
    >
      <span className="material-symbols-outlined text-[32px] text-[#b3261e]">cloud_off</span>
      <p className="font-body-sm text-[#3e4a39]">{error?.message || "कुछ गलत हो गया। कृपया पुनः प्रयास करें।"}</p>
      <button
        type="button"
        onClick={onRetry}
        className="px-5 py-2 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800] transition-colors"
      >
        पुनः प्रयास करें
      </button>
    </div>
  );
}

// Each category loads and fails independently
function FeaturedGroup({ category, limit, onOpenProduct }) {
  const { items, status, error, retry } = useFeaturedProducts(category, limit); // no limit = show all

  if (status === "loading") {
    return Array.from({ length: 2 }, (_, i) => <CardSkeleton key={`sk-${category}-${i}`} />);
  }
  if (status === "error") return <GroupError error={error} onRetry={retry} />;
  if (status === "empty") return null;

  return items.map((p) => <ProductCard key={`${category}-${p.id}`} product={p} onOpen={onOpenProduct} />);
}

export function FeaturedProductsGrid({ onOpenProduct }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
      <FeaturedGroup category="sarees" onOpenProduct={onOpenProduct} />
      <FeaturedGroup category="suits" onOpenProduct={onOpenProduct} />
    </div>
  );
}
