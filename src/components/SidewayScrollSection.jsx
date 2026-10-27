import React, { useRef, useState, useEffect } from 'react';

const END_THRESHOLD = 320; // px from the end that triggers the next page

export const SidewayScrollSection = ({
  id, badgeText, badgeIcon, title, subtitle, description,
  products = [],
  bgGradient = 'bg-white',
  onOpenProductModal,
  // new
  status = 'success', // loading | success | empty | error
  error = null,
  onRetry,
  hasMore = false,
  isLoadingMore = false,
  loadMoreError = null,
  onReachEnd,
  onRetryLoadMore,
}) => {
  const interactiveAreaRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const trackRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [thumbWidthPercent, setThumbWidthPercent] = useState(25);
  const [thumbLeftPercent, setThumbLeftPercent] = useState(0);

  // Mouse drag-to-scroll on cards state
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [hasDraggedCards, setHasDraggedCards] = useState(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  // Bottom scrollbar thumb dragging state
  const [isDraggingThumb, setIsDraggingThumb] = useState(false);
  const thumbDragStartXRef = useRef(0);
  const thumbDragStartScrollLeftRef = useRef(0);

  // Smooth wheel momentum accumulator
  const wheelTargetRef = useRef(null);
  const wheelRafRef = useRef(null);

  const onReachEndRef = useRef(onReachEnd);
  onReachEndRef.current = onReachEnd;

  const stopWheelAnimation = () => {
    if (wheelRafRef.current !== null) {
      cancelAnimationFrame(wheelRafRef.current);
      wheelRafRef.current = null;
    }
    wheelTargetRef.current = null;
  };

  const updateScrollMetrics = () => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

    if (scrollLeft + clientWidth >= scrollWidth - END_THRESHOLD) {
      onReachEndRef.current?.();
    }

    const maxScroll = scrollWidth - clientWidth;
    const ratio = clientWidth / (scrollWidth || 1);
    const calculatedWidth = Math.min(45, Math.max(14, ratio * 100));
    setThumbWidthPercent(calculatedWidth);

    if (maxScroll > 0) {
      const progress = Math.min(1, Math.max(0, scrollLeft / maxScroll));
      const availableTravel = 100 - calculatedWidth;
      setThumbLeftPercent(progress * availableTravel);
      setScrollProgress(progress * 100);
    } else {
      setThumbLeftPercent(0);
      setScrollProgress(0);
    }
  };

  // Scroll and Resize event listeners
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    updateScrollMetrics();
    el.addEventListener('scroll', updateScrollMetrics, { passive: true });
    window.addEventListener('resize', updateScrollMetrics);

    return () => {
      el.removeEventListener('scroll', updateScrollMetrics);
      window.removeEventListener('resize', updateScrollMetrics);
    };
  }, [products]);

  // Smooth mouse wheel horizontal scroll
  useEffect(() => {
    const wrapper = interactiveAreaRef.current;
    const container = scrollContainerRef.current;
    const targetElement = wrapper || container;
    if (!targetElement) return;

    const handleWheel = (e) => {
      const el = scrollContainerRef.current;
      if (!el) return;

      // 1. If horizontal trackpad swipe is dominant, let native gesture handle it
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        stopWheelAnimation();
        return;
      }

      // 2. If user is pressing Shift, browser handles horizontal scroll natively
      if (e.shiftKey) {
        stopWheelAnimation();
        return;
      }

      // 3. Normalize delta across browsers (Firefox line mode vs Chrome pixel mode)
      let delta = e.deltaY;
      if (e.deltaMode === 1) {
        delta *= 38; // 1 line ≈ 38px
      } else if (e.deltaMode === 2) {
        delta *= 350; // page mode
      }

      if (delta === 0) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      const currentScroll = el.scrollLeft;
      const isAtStart = currentScroll <= 2;
      const isAtEnd = currentScroll >= maxScroll - 2;
      const scrollingDown = delta > 0;
      const scrollingUp = delta < 0;

      // 4. Edge pass-through: allow vertical page scroll if at extreme edges
      if ((scrollingDown && isAtEnd) || (scrollingUp && isAtStart)) {
        stopWheelAnimation();
        return;
      }

      // 5. Intercept wheel for cards scrolling
      e.preventDefault();

      const scrollStep = delta * 1.35;
      let currentTarget = wheelTargetRef.current !== null ? wheelTargetRef.current : currentScroll;
      currentTarget = Math.max(0, Math.min(maxScroll, currentTarget + scrollStep));
      wheelTargetRef.current = currentTarget;

      // Start RAF smooth interpolation loop
      if (wheelRafRef.current === null) {
        const step = () => {
          const cont = scrollContainerRef.current;
          if (!cont || wheelTargetRef.current === null) {
            wheelRafRef.current = null;
            return;
          }

          const diff = wheelTargetRef.current - cont.scrollLeft;

          if (Math.abs(diff) <= 1.5) {
            cont.scrollLeft = wheelTargetRef.current;
            wheelTargetRef.current = null;
            wheelRafRef.current = null;
            updateScrollMetrics();
            return;
          }

          cont.scrollLeft += diff * 0.25;
          updateScrollMetrics();
          wheelRafRef.current = requestAnimationFrame(step);
        };

        wheelRafRef.current = requestAnimationFrame(step);
      }
    };

    targetElement.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      targetElement.removeEventListener('wheel', handleWheel);
      stopWheelAnimation();
    };
  }, [products]);

  // Card container mouse drag-to-scroll handlers
  const handleCardsMouseDown = (e) => {
    stopWheelAnimation();
    const el = scrollContainerRef.current;
    if (!el) return;
    setIsMouseDown(true);
    setHasDraggedCards(false);
    startXRef.current = e.pageX - el.offsetLeft;
    startScrollLeftRef.current = el.scrollLeft;
  };

  const handleCardsMouseMove = (e) => {
    if (!isMouseDown) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    const currentX = e.pageX - el.offsetLeft;
    const walk = (currentX - startXRef.current) * 1.25;
    if (Math.abs(walk) > 6) {
      setHasDraggedCards(true);
    }
    el.scrollLeft = startScrollLeftRef.current - walk;
  };

  const handleCardsMouseUpOrLeave = () => {
    setIsMouseDown(false);
    setTimeout(() => {
      setHasDraggedCards(false);
    }, 60);
  };

  // Button arrow scroll
  const scroll = (direction) => {
    stopWheelAnimation();
    const el = scrollContainerRef.current;
    if (!el) return;

    const scrollAmount = Math.max(320, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  // Bottom stylish scrollbar: click on track to jump
  const handleTrackClick = (e) => {
    stopWheelAnimation();
    const track = trackRef.current;
    const container = scrollContainerRef.current;
    if (!track || !container) return;

    const rect = track.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const trackWidth = rect.width;
    const targetRatio = Math.max(0, Math.min(1, clickX / trackWidth));
    const maxScroll = container.scrollWidth - container.clientWidth;

    container.scrollTo({
      left: targetRatio * maxScroll,
      behavior: 'smooth',
    });
  };

  // Bottom stylish scrollbar: pointer drag on thumb
  const handleThumbPointerDown = (e) => {
    stopWheelAnimation();
    e.stopPropagation();
    e.preventDefault();
    const container = scrollContainerRef.current;
    if (!container) return;

    setIsDraggingThumb(true);
    thumbDragStartXRef.current = e.clientX;
    thumbDragStartScrollLeftRef.current = container.scrollLeft;

    const onPointerMove = (moveEvent) => {
      const track = trackRef.current;
      const cont = scrollContainerRef.current;
      if (!track || !cont) return;

      const deltaX = moveEvent.clientX - thumbDragStartXRef.current;
      const trackWidth = track.clientWidth;
      const maxScroll = cont.scrollWidth - cont.clientWidth;
      const availableTrackDistance = trackWidth * (1 - thumbWidthPercent / 100);

      if (availableTrackDistance > 0 && maxScroll > 0) {
        const scrollDelta = (deltaX / availableTrackDistance) * maxScroll;
        cont.scrollLeft = thumbDragStartScrollLeftRef.current + scrollDelta;
      }
    };

    const onPointerUp = () => {
      setIsDraggingThumb(false);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  return (
    <section id={id} className={`w-full py-14 lg:py-20 ${bgGradient} border-t border-[#bdcbb5]/30 relative overflow-hidden select-text`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dcf5d6] text-[#006c00] text-xs font-bold uppercase tracking-wider mb-2.5">
              <span className="material-symbols-outlined text-[16px]">{badgeIcon}</span>
              <span>{badgeText}</span>
            </div>

            <h2 className="font-headline-xl text-[#0c200d] font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              {title}
            </h2>

            <p className="font-headline-sm text-[#006c00] font-semibold text-base sm:text-lg mt-1">
              {subtitle}
            </p>

            <p className="font-body-md text-[#3e4a39] text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              {description}
            </p>
          </div>

          {/* Right Action & Sideway Scroll Controls */}
          <div className="flex flex-col items-start md:items-end gap-3 self-start md:self-auto shrink-0">
            {/* <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#48624b]">
                कुल {products.length} डिज़ाइन प्रदर्शित
              </span>
              <span className="text-xs text-[#006c00] font-bold bg-[#e1fbdc] px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">mouse</span>
                <span>माउस व्हील / स्क्रॉल</span>
              </span>
            </div> */}

            {/* Left / Right Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                aria-label="बाईं ओर स्क्रॉल करें"
                className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all ${
                  canScrollLeft
                    ? 'bg-white hover:bg-[#dcf5d6] text-[#006c00] border-[#bdcbb5] shadow-sm hover:scale-105 active:scale-95 cursor-pointer'
                    : 'bg-white/60 text-[#bdcbb5] border-[#bdcbb5]/40 cursor-not-allowed opacity-40'
                }`}
                title="बाईं ओर स्क्रॉल करें"
              >
                <span className="material-symbols-outlined text-[22px]">arrow_back</span>
              </button>

              <button
                type="button"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                aria-label="दाहिनी ओर स्क्रॉल करें"
                className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all ${
                  canScrollRight
                    ? 'bg-[#006c00] hover:bg-[#008800] text-white border-[#006c00] shadow-sm hover:scale-105 active:scale-95 cursor-pointer'
                    : 'bg-[#bdcbb5] text-white/70 border-[#bdcbb5] cursor-not-allowed opacity-40'
                }`}
                title="दाहिनी ओर स्क्रॉल करें"
              >
                <span className="material-symbols-outlined text-[22px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Area: Product Cards + Bottom Stylish Scrollbar */}
        <div ref={interactiveAreaRef} className="relative">
          {/* Sideway Horizontal Scrollable Container */}
          <div
            ref={scrollContainerRef}
            onMouseDown={handleCardsMouseDown}
            onMouseMove={handleCardsMouseMove}
            onMouseUp={handleCardsMouseUpOrLeave}
            onMouseLeave={handleCardsMouseUpOrLeave}
            className={`flex items-stretch gap-5 sm:gap-6 overflow-x-auto pb-4 pt-1 stylish-horizontal-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-12 lg:px-12 select-none ${
              isMouseDown ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {status === 'loading' &&
              Array.from({ length: 5 }, (_, i) => (
                <div key={`sk-${i}`} aria-hidden="true"
                  className="w-[190px] sm:w-[245px] lg:w-[265px] shrink-0 bg-white rounded-2xl border border-[#bdcbb5]/40 overflow-hidden animate-pulse">
                  <div className="aspect-[4/5] bg-[#e1fbdc]" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 w-3/4 rounded bg-[#e1fbdc]" />
                    <div className="h-3 w-1/2 rounded bg-[#e1fbdc]" />
                  </div>
                </div>
              ))}

            {status === 'error' && (
              <div role="alert" className="w-full flex flex-col items-center gap-3 py-10 text-center">
                <span className="material-symbols-outlined text-[32px] text-[#b3261e]">cloud_off</span>
                <p className="font-body-sm text-[#3e4a39]">{error?.message || 'कुछ गलत हो गया।'}</p>
                <button type="button" onClick={onRetry}
                  className="px-5 py-2 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800]">
                  पुनः प्रयास करें
                </button>
              </div>
            )}

            {status === 'empty' && (
              <p className="w-full py-10 text-center font-body-sm text-[#48624b]">अभी इस श्रेणी में कोई उत्पाद उपलब्ध नहीं है।</p>
            )}
            {products.map((item) => {
              const whatsappText = encodeURIComponent(
                `नमस्ते मुस्तफाई क्लोदिंग, मैं '${item.name}' (${item.englishName}, ${item.price}) के बारे में अधिक विवरण जानना चाहती हूँ।`
              );
              const whatsappUrl = `https://wa.me/919691522234?text=${whatsappText}`;

              const handleCardClick = () => {
                if (hasDraggedCards) return;
                onOpenProductModal?.(item);
              };

              return (
                <div
                  key={item.id}
                  className="w-[190px] sm:w-[245px] lg:w-[265px] shrink-0 flex flex-col bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 border border-[#bdcbb5]/40 group hover:-translate-y-1"
                >
                  {/* Product Image Stage */}
                  <div 
                    onClick={handleCardClick}
                    className="relative aspect-[4/5] overflow-hidden bg-[#e1fbdc]/40 cursor-pointer"
                  >
                    <img
                      src={item.mainImage}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 pointer-events-none"
                      loading="lazy"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[#006c00] font-label-sm text-xs font-bold shadow-xs">
                        {item.badge}
                      </span>
                      {item.discountBadge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white font-label-sm text-[11px] font-bold shadow-xs">
                          {item.discountBadge}
                        </span>
                      )}
                    </div>

                    {/* Rating Overlay */}
                    {/* <div className="absolute bottom-3 left-3 bg-black/65 backdrop-blur-xs text-white px-2.5 py-1 rounded-xl flex items-center gap-1 text-xs pointer-events-none">
                      <span className="material-symbols-outlined text-[14px] text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                      <span className="font-bold">{item.rating}</span>
                      <span className="text-white/70 text-[10px]">({item.reviewsCount})</span>
                    </div> */}

                    {/* Quick View Hover Prompt */}
                    <div className="absolute inset-0 bg-[#006c00]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <span className="bg-white text-[#006c00] font-bold text-xs px-4 py-2 rounded-full shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        <span className="material-symbols-outlined text-[16px]">visibility</span>
                        <span>त्वरित झलक देखें</span>
                      </span>
                    </div>
                  </div>

                  {/* Product Card Details */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#48624b] font-semibold block line-clamp-1">
                        {item.fabric}
                      </span>

                      <h3 
                        onClick={handleCardClick}
                        className="font-headline-sm text-[#0c200d] font-bold text-lg sm:text-[19px] leading-snug mt-1 group-hover:text-[#006c00] transition-colors cursor-pointer line-clamp-1"
                        title={item.name}
                      >
                        {item.name}
                      </h3>

                      <p className="text-xs text-[#6e7b68] mt-0.5 line-clamp-1">
                        {item.englishName}
                      </p>

                      {/* <div className="mt-2.5 flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-[#006c00]">
                          {item.price}
                        </span>
                        {item.originalPrice && (
                          <span className="text-xs text-[#6e7b68] line-through">
                            {item.originalPrice}
                          </span>
                        )}
                      </div> */}

                      {item.colors && item.colors.length > 0 && (
                        <div className="mt-2.5 flex items-center gap-1.5">
                          <span className="text-[10px] text-[#48624b] font-medium mr-1">
                            रंग:
                          </span>
                          {item.colors.slice(0, 4).map((c) => (
                            <span
                              key={c.name}
                              className="w-3.5 h-3.5 rounded-full border border-black/15 shadow-2xs"
                              style={{ backgroundColor: c.hex }}
                              title={c.name}
                            />
                          ))}
                          {item.colors.length > 4 && (
                            <span className="text-[10px] text-[#6e7b68]">
                              +{item.colors.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Card Bottom Action Buttons */}
                    <div className="pt-1 border-t border-[#bdcbb5]/30 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProductModal?.(item)}
                        className="flex-1 py-2 px-3 rounded-xl bg-[#e1fbdc] hover:bg-[#006c00] text-[#006c00] hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">visibility</span>
                        <span>विवरण देखें</span>
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366] text-[#128C7E] hover:text-white flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
                        title="WhatsApp पर पूछताछ करें"
                        aria-label="WhatsApp"
                      >
                        <span className="material-symbols-outlined text-[18px]">chat</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
            {isLoadingMore && (
              <div className="w-[120px] shrink-0 flex items-center justify-center" aria-live="polite">
                <span className="w-8 h-8 rounded-full border-4 border-[#bdcbb5] border-t-[#006c00] animate-spin" />
              </div>
            )}

            {loadMoreError && (
              <div role="alert" className="w-[220px] shrink-0 flex flex-col items-center justify-center gap-2 text-center p-4 rounded-2xl bg-white border border-[#bdcbb5]/40">
                <p className="text-xs text-[#3e4a39]">{loadMoreError.message}</p>
                <button type="button" onClick={onRetryLoadMore}
                  className="px-4 py-1.5 rounded-lg bg-[#006c00] text-white text-xs font-semibold">
                  पुनः प्रयास करें
                </button>
              </div>
            )}
          </div>

          {/* BOTTOM STYLISH SCROLL BAR & CONTROLS */}
          <div className="mt-5 pt-3 border-t border-[#bdcbb5]/20">
            {/*  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#48624b]">
                <span className="w-6 h-6 rounded-full bg-[#dcf5d6] text-[#006c00] flex items-center justify-center shadow-2xs">
                  <span className="material-symbols-outlined text-[15px]">mouse</span>
                </span>
                <span>
                  माउस व्हील घुमाएँ या नीचे दिए गए <strong className="text-[#006c00] font-semibold">स्क्रोलबार</strong> को खींचें
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#006c00] bg-[#e1fbdc] px-2.5 py-0.5 rounded-full">
                  {Math.round(scrollProgress)}% देखा
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => scroll('left')}
                    disabled={!canScrollLeft}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-colors ${
                      canScrollLeft
                        ? 'bg-white border border-[#bdcbb5] text-[#006c00] hover:bg-[#dcf5d6] cursor-pointer'
                        : 'bg-white/40 border border-[#bdcbb5]/30 text-[#bdcbb5] cursor-not-allowed'
                    }`}
                    title="थोड़ा पीछे स्क्रॉल करें"
                    aria-label="पीछे स्क्रॉल करें"
                  >
                    <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => scroll('right')}
                    disabled={!canScrollRight}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-colors ${
                      canScrollRight
                        ? 'bg-white border border-[#bdcbb5] text-[#006c00] hover:bg-[#dcf5d6] cursor-pointer'
                        : 'bg-white/40 border border-[#bdcbb5]/30 text-[#bdcbb5] cursor-not-allowed'
                    }`}
                    title="थोड़ा आगे स्क्रॉल करें"
                    aria-label="आगे स्क्रॉल करें"
                  >
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                  </button>
                </div>
              </div>
            </div> */}

            {/* Draggable Stylish Scrollbar Track */}
            {/* <div
              ref={trackRef}
              onClick={handleTrackClick}
              className="relative h-3.5 sm:h-4 w-full rounded-full bg-[#dcf5d6]/70 border border-[#bdcbb5]/50 shadow-inner p-0.5 cursor-pointer select-none group hover:bg-[#d0e9cb] transition-colors"
              title="स्क्रॉल करने के लिए यहाँ क्लिक करें या हैंडल को खींचें"
            >
              <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 h-[2px] bg-[#bdcbb5]/40 rounded-full pointer-events-none" />

              <div
                onPointerDown={handleThumbPointerDown}
                className={`absolute top-0.5 bottom-0.5 rounded-full bg-gradient-to-r from-[#006c00] via-[#008000] to-[#006c00] shadow-md shadow-[#006c00]/30 transition-shadow ${
                  isDraggingThumb
                    ? 'cursor-grabbing scale-y-110 shadow-lg shadow-[#006c00]/50 ring-2 ring-[#006c00]/30'
                    : 'cursor-grab hover:scale-y-105 hover:shadow-[#006c00]/40'
                }`}
                style={{
                  width: `${thumbWidthPercent}%`,
                  left: `${thumbLeftPercent}%`,
                }}
              >
                <div className="w-full h-full flex items-center justify-center gap-1 pointer-events-none">
                  <span className="w-0.5 h-2 bg-white/80 rounded-full" />
                  <span className="w-0.5 h-2 bg-white/80 rounded-full" />
                  <span className="w-0.5 h-2 bg-white/80 rounded-full" />
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};