// src/components/ShowcaseProductModal.jsx
import React, { useState } from 'react';

export function ShowcaseProductModal({
  product,
  isOpen,
  onClose,
  onOpenBookingModal,
}) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  if (!isOpen || !product) return null;

  const currentSize = selectedSize || product.sizes?.[0] || 'मानक';
  const currentColor = product.colors?.[selectedColorIndex] || product.colors?.[0];

  const whatsappMessage = encodeURIComponent(
    `नमस्ते वान्या (Mustafai Collection), मैं '${product.name}' (${product.englishName}) के बारे में पूछताछ करना चाहती हूँ।\n` +
    `मूल्य: ${product.price}\n` +
    `चुना गया आकार: ${currentSize}\n` +
    `रंग विकल्प: ${currentColor?.name || 'डिफ़ॉल्ट'}\n` +
    `कृपया उपलब्धता और डिलीवरी की जानकारी दें।`
  );

  const whatsappUrl = `https://wa.me/919876543210?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#0c200d]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div 
        className="bg-white max-w-2xl w-full  forsmallscreen:w-[90%] rounded-3xl p-5 sm:p-7 shadow-2xl relative max-h-[92vh] overflow-y-auto border border-[#bdcbb5]/40"
        role="dialog"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#e1fbdc] hover:bg-[#d4f7cc] text-[#0c200d] flex items-center justify-center transition-colors z-10"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* Category & Badge */}
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full bg-[#dcf5d6] text-[#006c00] text-xs font-bold uppercase tracking-wider">
            {product.categoryLabel}
          </span>
          <span className="px-3 py-1 rounded-full bg-[#006c00] text-white text-xs font-semibold">
            {product.badge}
          </span>
          {product.discountBadge && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
              {product.discountBadge}
            </span>
          )}
        </div>

        {/* Product Title */}
        <h3 className="text-[#0c200d] font-bold text-2xl sm:text-3xl leading-snug">
          {product.name}
        </h3>
        <p className="text-[#48624b] text-sm mt-0.5 font-medium">
          {product.englishName} • {product.tagline}
        </p>

        {/* Price & Rating Bar */}
        {/* <div className="my-4 p-4 rounded-2xl bg-[#f7fcf5] border border-[#bdcbb5]/40 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#006c00]">
              {product.price}
            </span>
            {product.originalPrice && (
              <span className="text-base text-[#6e7b68] line-through font-normal">
                {product.originalPrice}
              </span>
            )}
            <span className="text-xs text-[#006c00] font-semibold bg-[#dcf5d6] px-2 py-0.5 rounded-md">
              कर सहित
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-[#bdcbb5]/30">
            <span className="text-xs font-bold text-[#0c200d]">★ {product.rating}</span>
            <span className="text-[11px] text-[#6e7b68]">({product.reviewsCount} समीक्षाएं)</span>
          </div>
        </div> */}

        {/* Details Grid */}
        <div className="grid grid-cols-1  forsmallscreen:w-[80%] forsmallscreen:mx-auto sm:w-full  sm:grid-cols-12 gap-5 my-4 mt-7">
          <div className="sm:col-span-5 flex flex-col gap-2">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#e1fbdc]/50 relative border border-[#bdcbb5]/40">
              <img
                src={product.mainImage}
                alt={product.name}
                className="w-full h-full   object-cover"
              />
            </div>
            <div className="p-2.5 rounded-xl bg-[#ebffe5] text-center border border-[#bdcbb5]/30">
              <span className="text-xs text-[#1e502f] font-semibold block">
                🌿 प्राकृतिक व त्वचा-सुरक्षित सामग्री
              </span>
            </div>
          </div>

          <div className="sm:col-span-7 flex flex-col gap-4">
            <p className="text-[#3e4a39] text-sm leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold uppercase text-[#0c200d] tracking-wider">
                    आकार (Size):
                  </span>
                  <span className="text-[11px] text-[#006c00] font-semibold">
                    {currentSize} चयनित
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        currentSize === s
                          ? 'bg-[#006c00] text-white font-bold shadow-xs'
                          : 'bg-[#f0f9ed] text-[#2c3d28] border border-[#bdcbb5]/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <span className="text-xs font-bold uppercase text-[#0c200d] tracking-wider block mb-1.5">
                  उपलब्ध रंग छाया:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs border ${
                        selectedColorIndex === idx
                          ? 'border-[#006c00] bg-[#e1fbdc] font-bold text-[#006c00]'
                          : 'border-[#bdcbb5]/40 bg-white text-[#3e4a39]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            {product.detailedPoints && (
              <div className="p-3 rounded-xl bg-[#f7fcf5] border border-[#bdcbb5]/30">
                <span className="text-xs font-bold text-[#0c200d] uppercase block mb-1">
                  मुख्य विशेषताएं:
                </span>
                <ul className="space-y-1 text-xs text-[#3e4a39]">
                  {product.detailedPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#006c00] font-bold">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 pt-4 border-t border-[#bdcbb5]/40 flex flex-col sm:flex-row items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>WhatsApp पर ऑर्डर व पूछताछ करें</span>
          </a>

          <button
            onClick={() => {
              onClose();
              onOpenBookingModal?.(`${product.name} (${product.categoryLabel})`);
            }}
            className="w-full sm:flex-1 py-3.5 px-5 rounded-xl bg-[#006c00] hover:bg-[#008800] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">event</span>
            <span>दुकान पर आएं</span>
          </button>
        </div>
      </div>
    </div>
  );
}