import { useState } from "react";
export const GarmentDetailScreen = ({
  garment,
  onNavigateHome,
  onNavigateCollection,
  onOpenBookingModal
}) => {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const activeColor = garment.colors[selectedColorIndex] || garment.colors[0];
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [inspectModalOpen, setInspectModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const displayImage = activeGalleryIndex === 0 ? activeColor.image : garment.galleryImages[activeGalleryIndex]?.image || activeColor.image;
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };
  const handleSelectColor = (idx) => {
    setSelectedColorIndex(idx);
    setActiveGalleryIndex(0);
    showToast(`${garment.colors[idx].name} \u091A\u0941\u0928\u093E \u0917\u092F\u093E`);
  };
  return <div className="flex flex-col w-full bg-[#ebffe5]">
      {
    /* Breadcrumb Bar */
  }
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
            {garment.name}
          </span>
        </nav>
      </div>

      {
    /* Main Product Showcase Split */
  }
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {
    /* Left Column: Visual Gallery & Micro-Interactions */
  }
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            {
    /* Main Showcase Viewport */
  }
            <div className="relative w-full rounded-2xl overflow-hidden bg-white shadow-sm aspect-[4/5] flex items-center justify-center border border-[#bdcbb5]/40 group">
              <img
    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
    alt={garment.name}
    src={displayImage}
  />

              {
    /* Handloom Authenticity Floating Badge */
  }
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-xs flex items-center gap-1.5 text-[#006c00] font-label-md text-xs sm:text-sm font-semibold border border-[#bdcbb5]/30">
                <span className="material-symbols-outlined text-[#006c00] text-[18px]">verified</span>
                <span>100% शुद्ध हाथ की कताई</span>
              </div>

              {
    /* Natural Dye Floating Badge */
  }
              <div className="absolute top-4 right-4 bg-[#b8f0c2]/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-xs flex items-center gap-1 text-[#1e502f] font-label-sm text-xs font-semibold">
                <span className="material-symbols-outlined text-[16px]">eco</span>
                <span>प्राकृतिक वनस्पति रंग</span>
              </div>

              {
    /* Zoom & Inspect Trigger Button */
  }
              <button
    onClick={() => setInspectModalOpen(true)}
    className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md flex items-center gap-1.5 text-[#0c200d] hover:text-[#006c00] hover:bg-[#e1fbdc] transition-all font-label-md text-xs sm:text-sm font-semibold cursor-pointer border border-[#bdcbb5]/40"
  >
                <span className="material-symbols-outlined text-[18px]">loupe</span>
                <span>कपड़े का सूक्ष्म रूप देखें</span>
              </button>
            </div>

            {
    /* Thumbnail Perspective Selector */
  }
            <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
              {garment.galleryImages.map((thumb, idx) => <button
    key={thumb.id}
    onClick={() => setActiveGalleryIndex(idx)}
    className={`flex-shrink-0 w-20 sm:w-24 h-28 sm:h-32 rounded-xl overflow-hidden bg-white shadow-xs p-1 transition-all focus:outline-none border ${activeGalleryIndex === idx ? "ring-2 ring-[#006c00] border-[#006c00]" : "opacity-70 hover:opacity-100 border-[#bdcbb5]/40"}`}
  >
                  <img
    className="w-full h-full object-cover rounded-lg"
    alt={thumb.label}
    src={thumb.image}
  />
                </button>)}

              <div className="w-20 sm:w-24 h-28 sm:h-32 rounded-xl bg-[#dcf5d6] flex flex-col items-center justify-center text-center p-2 shrink-0 border border-[#bdcbb5]/30">
                <span className="material-symbols-outlined text-[#006c00] text-[24px]">palette</span>
                <span className="font-label-sm text-[#3e4a39] font-bold mt-1">
                  {garment.colors.length} रंग उपलब्ध
                </span>
              </div>
            </div>

            {
    /* Artisan Proof Bar */
  }
            <div className="p-4 rounded-xl bg-[#e1fbdc]/60 flex items-center justify-between gap-4 border border-[#bdcbb5]/30">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#006c00] text-[26px]">eco</span>
                <div className="flex flex-col">
                  <span className="font-label-lg text-[#0c200d] font-bold">
                    पर्यावरण-सम्मत प्राकृतिक वस्त्र
                  </span>
                  <span className="font-body-sm text-[#3e4a39] text-xs sm:text-sm">
                    शून्य रासायनिक ब्लीच • हाथ से निकाला गया प्राकृतिक रेशा
                  </span>
                </div>
              </div>
              <span className="font-label-sm bg-white text-[#006c00] px-3 py-1.5 rounded-full font-bold shadow-xs border border-[#bdcbb5]/30 whitespace-nowrap">
                GOTS प्रमाणित
              </span>
            </div>
          </div>

          {
    /* Right Column: Interactive Color Lookup & Specs */
  }
          <div className="lg:col-span-5 flex flex-col gap-6">
            {
    /* Title & Identity Header */
  }
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="font-label-sm uppercase tracking-wider bg-[#b8f0c2] text-[#00210c] px-3 py-1 rounded-full font-bold text-xs">
                  उत्सव संग्रह 2025
                </span>
                <span className="font-label-sm text-[#48624b]">
                  सीमित संस्करण • कोड: VNY-CHK-804
                </span>
              </div>
              <h1 className="font-headline-lg text-[#0c200d] font-bold text-[26px] sm:text-[32px] mt-1">
                {garment.name}
              </h1>
              <p className="font-body-md text-[#48624b] text-[15px]">
                {garment.subtitle}
              </p>
            </div>

            {
    /* Interactive Color Engine (State Changes on Click!) */
  }
            <div className="p-5 sm:p-6 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/40 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm uppercase tracking-wider text-[#48624b] font-semibold">
                    रंग विकल्प
                  </span>
                  <span className="font-headline-sm text-[#0c200d] font-bold flex items-center gap-2 text-[18px]">
                    <span>{activeColor.name}</span>
                    <span
    className="w-2.5 h-2.5 rounded-full inline-block shadow-xs"
    style={{ backgroundColor: activeColor.hex }}
  />
                  </span>
                </div>
                <span className="font-label-sm text-[#1e502f] bg-[#e1fbdc] px-3 py-1 rounded-full font-semibold">
                  {garment.colors.length} प्राकृतिक रंग उपलब्ध
                </span>
              </div>

              {
    /* Color Swatch Circles */
  }
              <div className="flex items-center gap-3.5 flex-wrap">
                {garment.colors.map((color, idx) => <button
    key={color.id}
    onClick={() => handleSelectColor(idx)}
    className={`relative w-11 h-11 rounded-full flex items-center justify-center p-0.5 shadow-sm transition-transform active:scale-95 cursor-pointer ${selectedColorIndex === idx ? "ring-3 ring-[#006c00] ring-offset-2 scale-105" : "border border-[#bdcbb5]/60 hover:scale-105"}`}
    style={{ backgroundColor: color.hex }}
    title={color.name}
  >
                    {selectedColorIndex === idx && <span
    className={`material-symbols-outlined text-[18px] ${color.id === "hathidant" || color.id === "ivory" ? "text-[#0c200d]" : "text-white"}`}
  >
                        check
                      </span>}
                  </button>)}
              </div>

              {
    /* Dynamic Color Narrative Card */
  }
              <div className="p-4 rounded-xl bg-[#e1fbdc]/50 border border-[#bdcbb5]/30 flex flex-col gap-1 transition-all">
                <span className="font-label-sm uppercase tracking-wide text-[#006c00] font-bold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">palette</span>
                  <span>रंग की कहानी व प्राकृतिक स्रोत</span>
                </span>
                <p className="font-body-sm text-[#3e4a39] leading-relaxed text-[13px]">
                  {activeColor.story}
                </p>
                <div className="mt-1 pt-1 flex items-center gap-2 text-[11px] text-[#48624b] font-medium border-t border-[#bdcbb5]/30">
                  <span>स्रोत: {activeColor.source}</span>
                  <span>·</span>
                  <span className="italic">{activeColor.poeticTag}</span>
                </div>
              </div>
            </div>

            {
    /* Fabric & Craft Attributes 2x2 Bento Grid */
  }
            <div className="p-5 sm:p-6 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/40 flex flex-col gap-4">
              <h3 className="font-headline-sm text-[#0c200d] font-bold text-[18px] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#006c00] text-[20px]">texture</span>
                <span>कपड़े और शिल्पकला का ब्योरा</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex flex-col p-3.5 rounded-xl bg-[#e1fbdc]/50 border border-[#bdcbb5]/30">
                  <span className="font-label-sm text-[#48624b] uppercase font-semibold">
                    वस्त्र माध्यम
                  </span>
                  <span className="font-label-lg text-[#0c200d] font-bold mt-0.5">
                    शुद्ध चंदेरी सिल्क
                  </span>
                  <span className="font-body-sm text-[#3e4a39] text-xs">
                    मुलायम मलमल आंतरिक अस्तर
                  </span>
                </div>

                <div className="flex flex-col p-3.5 rounded-xl bg-[#e1fbdc]/50 border border-[#bdcbb5]/30">
                  <span className="font-label-sm text-[#48624b] uppercase font-semibold">
                    बुनाई परंपरा
                  </span>
                  <span className="font-label-lg text-[#0c200d] font-bold mt-0.5">
                    पारंपरिक हाथ करघा
                  </span>
                  <span className="font-body-sm text-[#3e4a39] text-xs">
                    मध्य प्रदेश के बुनकर परिवार
                  </span>
                </div>

                <div className="flex flex-col p-3.5 rounded-xl bg-[#e1fbdc]/50 border border-[#bdcbb5]/30">
                  <span className="font-label-sm text-[#48624b] uppercase font-semibold">
                    शिल्प व अलंकरण
                  </span>
                  <span className="font-label-lg text-[#0c200d] font-bold mt-0.5">
                    सूक्ष्म गोटा-पत्ती
                  </span>
                  <span className="font-body-sm text-[#3e4a39] text-xs">
                    हाथ से तनी हुई रेशम डोरियां
                  </span>
                </div>

                <div className="flex flex-col p-3.5 rounded-xl bg-[#e1fbdc]/50 border border-[#bdcbb5]/30">
                  <span className="font-label-sm text-[#48624b] uppercase font-semibold">
                    देखभाल विधि
                  </span>
                  <span className="font-label-lg text-[#0c200d] font-bold mt-0.5">केवल ड्राई क्लीन</span>
                  <span className="font-body-sm text-[#3e4a39] text-xs">
                    छाया में मलमल के कपड़े में रखें
                  </span>
                </div>
              </div>
            </div>

            {
    /* Atelier Actions (Inquiry & Showroom Trial) */
  }
            <div className="p-5 sm:p-6 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/40 flex flex-col gap-3.5">
              <span className="font-label-sm uppercase tracking-wide text-[#48624b] font-semibold">
                व्यक्तिगत परामर्श एवं शोरूम सेवा
              </span>

              {
    /* WhatsApp Inquiry */
  }
              <a
    className="w-full bg-[#006c00] hover:bg-[#008800] text-white py-3.5 px-6 rounded-xl flex items-center justify-center gap-3 font-label-lg font-semibold transition-all shadow-sm active:scale-[0.98]"
    href={`https://wa.me/919876543210?text=${encodeURIComponent(
      `\u0928\u092E\u0938\u094D\u0924\u0947, \u092E\u0941\u091D\u0947 '${garment.name} (${activeColor.name})' \u0915\u0947 \u0935\u093F\u0937\u092F \u092E\u0947\u0902 \u0935\u093F\u0938\u094D\u0924\u0943\u0924 \u091C\u093E\u0928\u0915\u093E\u0930\u0940 \u091A\u093E\u0939\u093F\u090F\u0964`
    )}`}
    target="_blank"
    rel="noopener noreferrer"
  >
                <span className="material-symbols-outlined text-[22px]">chat</span>
                <span>व्हाट्सएप पर इस परिधान की पूछताछ करें</span>
              </a>

              {
    /* Showroom Trial Appointment */
  }
              <button
    onClick={() => onOpenBookingModal(`${garment.name} (${activeColor.name})`)}
    className="w-full bg-[#dcf5d6] hover:bg-[#b8f0c2] text-[#0c200d] py-3.5 px-6 rounded-xl flex items-center justify-center gap-3 font-label-lg font-semibold transition-all active:scale-[0.98]"
  >
                <span className="material-symbols-outlined text-[20px] text-[#006c00]">
                  calendar_month
                </span>
                <span>शोरूम में ट्रायल के लिए समय तय करें</span>
              </button>

              {
    /* Phone and Store status */
  }
              <div className="flex items-center justify-between pt-2">
                <a
    className="flex items-center gap-2 text-[#48624b] hover:text-[#006c00] transition-colors font-body-sm text-sm"
    href="tel:+919876543210"
  >
                  <span className="material-symbols-outlined text-[18px]">phone</span>
                  <span>फोन पर बात करें: +91 98765 43210</span>
                </a>
                <span className="text-[#3e4a39] font-label-sm text-xs flex items-center gap-1.5 font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#006c00] inline-block animate-pulse" />
                  <span>स्टोर खुला है</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {
    /* Visual Variants Carousel: समान वस्त्र अन्य रंगों में */
  }
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="flex flex-col gap-1">
            <span className="font-label-sm uppercase tracking-widest text-[#006c00] font-semibold">
              परिमार्जित विकल्प
            </span>
            <h2 className="font-headline-lg text-[#0c200d] font-bold text-[24px] sm:text-[30px]">
              समान वस्त्र अन्य रंगों में
            </h2>
            <p className="font-body-md text-[#3e4a39] text-sm sm:text-base">
              एक ही पारंपरिक शिल्प, विविध प्राकृतिक छटाओं में सहेजा गया
            </p>
          </div>
          <span className="font-label-md text-[#006c00] font-bold bg-[#dcf5d6] px-3.5 py-1 rounded-full self-start md:self-auto">
            {garment.colors.length} रूप
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {garment.colors.map((c, idx) => <div
    key={c.id}
    onClick={() => handleSelectColor(idx)}
    className={`cursor-pointer flex flex-col bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 border ${selectedColorIndex === idx ? "ring-2 ring-[#006c00] border-[#006c00]" : "border-[#bdcbb5]/40"}`}
  >
              <div className="relative aspect-[4/5] bg-[#dcf5d6] overflow-hidden">
                <img
    className="w-full h-full object-cover"
    alt={c.name}
    src={c.image}
  />
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[#0c200d] px-2.5 py-1 rounded-full font-label-sm font-semibold text-xs shadow-xs">
                  {c.name.split(" ")[0]}
                </span>
              </div>
              <div className="p-4 sm:p-5 flex flex-col gap-2">
                <span className="font-label-sm text-[#48624b] text-xs">
                  स्रोत: {c.source}
                </span>
                <h3 className="font-headline-sm text-[#0c200d] font-bold text-[18px]">
                  {garment.name} ({c.name.split(" ")[0]})
                </h3>
                <p className="font-body-sm text-[#3e4a39] line-clamp-2 text-xs leading-relaxed">
                  {c.story}
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-[#bdcbb5]/30">
                  <span className="font-label-sm text-[#006c00] font-bold">प्रदर्शन उपलब्ध</span>
                  <button className="font-label-sm text-[#0c200d] underline font-semibold hover:text-[#006c00]">
                    अवलोकन करें
                  </button>
                </div>
              </div>
            </div>)}
        </div>
      </section>

      {
    /* Artisan's Note Section */
  }
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 w-full">
        <div className="bg-white rounded-2xl p-6 sm:p-10 lg:p-12 shadow-sm border border-[#bdcbb5]/40 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-4 flex flex-col items-center text-center lg:items-start lg:text-left gap-3.5">
              <div className="w-24 h-24 rounded-full overflow-hidden shadow-md border-2 border-[#006c00]">
                <img
    className="w-full h-full object-cover"
    alt={garment.artisan.name}
    src={garment.artisan.image}
  />
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-[#0c200d] font-bold text-[19px]">
                  {garment.artisan.name}
                </span>
                <span className="font-label-sm text-[#48624b]">
                  {garment.artisan.role} ({garment.artisan.experience})
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[#006c00]">
                <span className="material-symbols-outlined text-[20px]">verified</span>
                <span className="font-label-sm font-semibold">हथकरघा परंपरा संरक्षक</span>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-3.5">
              <span className="material-symbols-outlined text-[#006c00] text-[40px] leading-none">
                format_quote
              </span>
              <blockquote className="font-headline-md text-[#0c200d] leading-relaxed font-normal text-[18px] sm:text-[22px] italic">
                "{garment.artisan.quote}"
              </blockquote>
              <p className="font-body-sm text-[#3e4a39] leading-relaxed">
                इस विशेष वस्त्र में प्रयुक्त ज़री को शुद्ध तांबे और चांदी के तार पर २४ कैरट सोने की
                सूक्ष्म परत चढ़ाकर पारंपरिक प्रक्रिया द्वारा हाथों से बुना गया है।
              </p>
            </div>
          </div>
        </div>
      </section>

      {
    /* Fabric Macro Zoom Modal */
  }
      {inspectModalOpen && <div className="fixed inset-0 z-50 bg-[#213521]/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-2xl p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
    onClick={() => setInspectModalOpen(false)}
    className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#dcf5d6] flex items-center justify-center text-[#3e4a39] hover:text-[#0c200d]"
  >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
            <div className="flex items-center gap-2 text-[#006c00] mb-2">
              <span className="material-symbols-outlined text-[20px]">loupe</span>
              <span className="font-label-sm uppercase font-semibold">सूक्ष्म बुनाई विवरण</span>
            </div>
            <h3 className="font-headline-md text-[#0c200d] font-bold text-[22px]">
              कपड़े की बनावट और धागों का विवरण
            </h3>
            <p className="font-body-sm text-[#3e4a39] mt-1 mb-4">
              चंदेरी सिल्क का प्राकृतिक ताना-बाना, १०० काउंट रेशम और हाथों से टांके गए जरी के धागे।
            </p>
            <div className="w-full aspect-video rounded-xl overflow-hidden bg-[#dcf5d6] shadow-inner border border-[#bdcbb5]/40 mb-4">
              <img
    className="w-full h-full object-cover hover:scale-125 transition-transform duration-500 cursor-zoom-in"
    alt="Macro Weave Inspection"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQyVSolAtdvRBHkgFG9Hc3YfHi7xMwURhzdXrNvuCR2OSBlwzauE_1rXoKdXROwu8u5KONPEj4fFlRcNs7uRJOIKCDzteSFsyiRNdepIBop-T6HhUzbnqdA0dCyaJc-hoXP_54qy5SL_g6nQj65OZaK96rn5DxpDawnn5cxWW8fs3Yw4S_lmmkL6fDSYunwpYgb9NkvAfCEYVeOT4YaweqNKlvRYi6E3Ae3-9OTwo-sd6XDP342KVv"
  />
            </div>
            <div className="p-3 rounded-lg bg-[#e1fbdc] flex items-center justify-between text-xs text-[#006c00] font-semibold">
              <span>ज़ूम करने हेतु छवि पर कर्सर ले जाएं</span>
              <span>१००% रेशमी धागा</span>
            </div>
          </div>
        </div>}

      {
    /* Toast Notification */
  }
      {toastMessage && <div className="fixed bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-[#213521] text-[#dff8d9] rounded-full shadow-lg font-body-sm text-sm flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <span className="material-symbols-outlined text-[#84fd6e] text-[18px]">palette</span>
          <span>{toastMessage}</span>
        </div>}
    </div>;
};
