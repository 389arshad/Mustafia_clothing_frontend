import { useState, useMemo, useEffect } from "react";
import { GARMENTS } from "../data/garments";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  DUPATTA_COLLECTION,
  BRA_COLLECTION,
  PANTIES_COLLECTION,
} from '../data/showCaseData';
import { SidewayScrollSection } from '../components/SidewayScrollSection.jsx';
import { ShowcaseProductModal } from "../components/ShowcaseProductModel.jsx";
export const CollectionScreen = ({
  onSelectGarment,
  onOpenBookingModal,
  onOpenGarmentModal,
  initialSearchQuery = ""
}) => {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedOccasion, setSelectedOccasion] = useState("all");
  const [selectedFabric, setSelectedFabric] = useState("all");
  const [selectedColor, setSelectedColor] = useState("all");
  const [openColorOption, setOpenColorOption] = useState(false);
  const [screenWidth, setScreenWidth] = useState(1480);
  const [displayDropDownAndUpIcons, setDisplayDropDownAndUpIcons] = useState(true);
  const [isWidthSet, setIsWidthSet] = useState(false);

  const filteredGarments = useMemo(() => {
    return GARMENTS.filter((garment) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || garment.name.toLowerCase().includes(query) || garment.subtitle.toLowerCase().includes(query) || garment.description.toLowerCase().includes(query) || garment.origin.toLowerCase().includes(query) || garment.fabricName.toLowerCase().includes(query);
      const matchesOccasion = selectedOccasion === "all" || garment.occasion === selectedOccasion;
      const matchesFabric = selectedFabric === "all" || garment.fabric === selectedFabric;
      const matchesColor = selectedColor === "all" || garment.colors.some((c) => {
        if (selectedColor === "green") return c.id.includes("panna") || c.id.includes("sage");
        if (selectedColor === "blue") return c.id.includes("neel") || c.id.includes("indigo");
        if (selectedColor === "yellow") return c.id.includes("haldi");
        if (selectedColor === "red") return c.id.includes("gulabi") || c.id.includes("majeeth") || c.id.includes("magenta");
        if (selectedColor === "ivory") return c.id.includes("hathidant") || c.id.includes("ivory") || c.id.includes("shwet");
        return true;
      });
      return matchesSearch && matchesOccasion && matchesFabric && matchesColor;
    });
  }, [searchQuery, selectedOccasion, selectedFabric, selectedColor]);
  const resetAllFilters = () => {
    setSearchQuery("");
    setSelectedOccasion("all");
    setSelectedFabric("all");
    setSelectedColor("all");
  };

  // getting screenwidth
  window.addEventListener("resize", () => {
    setScreenWidth(() => window.innerWidth);
});
  
  //applying changes when screenwidth is 540px
  useEffect(() => {
    console.log(screenWidth);
    if(screenWidth <= 540 && !isWidthSet){
      setOpenColorOption(true);
      setDisplayDropDownAndUpIcons(false);
      setIsWidthSet(() => true);
      // console.log(screenWidth);
    }

    if(screenWidth > 540 && isWidthSet){
      setOpenColorOption(() => false);
      setDisplayDropDownAndUpIcons(() => true)
      setIsWidthSet(() => false);
    }
  },[screenWidth, isWidthSet]);

 // Modal state
  const [selectedShowcaseProduct, setSelectedShowcaseProduct] = useState(null);
  const [isShowcaseModalOpen, setIsShowcaseModalOpen] = useState(false);
  
  const handleOpenShowcaseProduct = (product) => {
    setSelectedShowcaseProduct(product);
    setIsShowcaseModalOpen(true);
  };

  return <div className="flex flex-col w-full bg-[#ebffe5]">
      {
    /* Top Curatorial Banner / Intro */
  }
      <section className="relative w-full px-6 sm:px-6 lg:px-12 py-10 md:py-16 bg-[#e1fbdc]/50 border-b border-[#bdcbb5]/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8 relative z-10">
          <div className="flex flex-col max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#b8f0c2] text-[#1e502f] font-label-sm uppercase tracking-wider text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#006c00] animate-pulse" />
                हमारा नया कलेक्शन 2026
              </span>
              <span className="font-label-sm text-[#48624b]">लड़कियों और महिलाओं के लिए</span>
            </div>
            <h1 className="font-headline-xl text-[#0c200d] tracking-tight leading-tight text-[28px] sm:text-[38px] font-bold">
              कपड़ों का खूबसूरत संग्रह
            </h1>
            <p className="font-body-xl text-[#3e4a39] mt-2 max-w-2xl leading-relaxed">
              मुस्तफाई कलेक्शन में देखें लड़कियों और महिलाओं के लिए रेडीमेड कपड़ों और अपनी पसंद के अनुसार सिलवाने के लिए कपड़े के पीस का संग्रह। अपनी जरूरत, पसंद और बजट के अनुसार चुनें अपने मनपसंद कपड़े।
            </p>
          </div>

          {
    /* Curatorial Meta Metric Box */
  }
          {/* <div className="flex items-center gap-6 bg-white/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-xs self-start md:self-auto border border-[#bdcbb5]/40">
            <div className="flex flex-col">
              <span className="font-label-sm text-[#48624b] uppercase font-semibold">कुल कृतियाँ</span>
              <span className="font-headline-md text-[#006c00] font-bold text-[22px]">४८+ परिधान</span>
            </div>
            <div className="w-px h-10 bg-[#bdcbb5]/60" />
            <div className="flex flex-col">
              <span className="font-label-sm text-[#48624b] uppercase font-semibold">प्रमाणिकता</span>
              <span className="font-headline-md text-[#0c200d] font-bold text-[22px]">१००% नैसर्गिक</span>
            </div>
          </div> */}
        </div>
      </section>

      {
    /* Interactive Filter & Archive Search Bar */
  }
      <section className="sticky forsmallscreen:flex forsmallscreen:flex-row forsmallscreen:item-start top-16 lg:top-20 z-40 w-full bg-white/95 backdrop-blur-md py-4 sm:py-5 shadow-xs border-b border-[#bdcbb5]/30">
        <div className="max-w-7xl sm:ml-[6px] md:ml-[32px] mr-auto px-6 sm:px-6 lg:px-12 flex flex-col gap-4">
          {
    /* Primary Controls Row: Search & Occasion */
  }
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {
    /* Search Input */
  }
            {/* <div className="relative flex-1 max-w-md">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#48624b] text-[20px]">
                search
              </span>
              <input
    type="text"
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    placeholder="परिधान, फैब्रिक या शैली खोजें..."
    className="w-full pl-11 pr-9 py-2.5 rounded-xl bg-[#e1fbdc]/50 text-[#0c200d] placeholder:text-[#3e4a39]/70 font-body-sm text-sm border border-[#bdcbb5]/40 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#006c00]/30 transition-all"
  />
              {searchQuery && <button
    onClick={() => setSearchQuery("")}
    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#48624b] hover:text-[#0c200d]"
  >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>}
            </div> */}

            {
    /* Occasion Filter Buttons */
  }
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
              <span className="font-label-sm text-[#48624b] whitespace-nowrap mr-1 font-semibold">
                अवसर:
              </span>
              {[
    { id: "all", label: "रोजमर्रा के कपड़े" },
    { id: "utsav", label: "पार्टी और समारोह" },
    { id: "office", label: "त्योहार और विशेष अवसर" },
    { id: "evening", label: "\u0936\u093E\u092E \u0915\u0940 \u0926\u093E\u0935\u0924" }
  ].map((occ) => <button
    key={occ.id}
    onClick={() => setSelectedOccasion(occ.id)}
    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all shadow-xs ${selectedOccasion === occ.id ? "bg-[#006c00] text-white shadow-xs" : "bg-[#dcf5d6] text-[#3e4a39] hover:bg-[#d0e9cb]"}`}
  >
                  {occ.label}
                </button>)}
            </div>
          </div>

          {
    /* Secondary Filters: Fabric & Color Palettes */
  }
         {openColorOption && <div className="flex flex-col md:flex-row xl:flex-row md:items-center justify-between gap-4 pt-3 border-t border-[#bdcbb5]/30">
            {
    /* Fabric Chips */
  }
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              <span className="font-label-sm text-[#48624b] whitespace-nowrap mr-1 font-semibold">
                कपड़ा (फैब्रिक):
              </span>
              {[
    { id: "all", label: "\u0938\u092D\u0940 \u0935\u0938\u094D\u0924\u094D\u0930" },
    { id: "chanderi", label: "रेडीमेड कपड़े" },
    { id: "linen", label: "सूती कपड़े" },
    { id: "cotton", label: "कपड़े के पीस" },
    { id: "banarasi", label: "अन्य कपड़े" }
  ].map((fab) => <button
    key={fab.id}
    onClick={() => setSelectedFabric(fab.id)}
    className={`px-3 py-1 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${selectedFabric === fab.id ? "bg-[#b8f0c2] text-[#00210c] font-semibold" : "bg-[#e1fbdc]/60 text-[#3e4a39] hover:bg-[#dcf5d6]"}`}
  >
                  {fab.label}
                </button>)}
            </div>

            {
    /* Color Palette Dots */
  }
            <div className="flex items-center gap-2.5">
              <span className="font-label-sm text-[#48624b] whitespace-nowrap font-semibold">
                रंग पट्टी:
              </span>
              <button
    onClick={() => setSelectedColor("all")}
    className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${selectedColor === "all" ? "bg-[#006c00] text-white" : "bg-[#dcf5d6] text-[#006c00]"}`}
  >
                सभी
              </button>

              <button
    onClick={() => setSelectedColor("green")}
    className={`relative w-6 h-6 rounded-full transition-transform hover:scale-110 shadow-xs ${selectedColor === "green" ? "ring-2 ring-[#006c00] ring-offset-2" : ""}`}
    style={{ backgroundColor: "#009000" }}
    title="पन्ना हरा"
  />

              <button
    onClick={() => setSelectedColor("blue")}
    className={`relative w-6 h-6 rounded-full transition-transform hover:scale-110 shadow-xs ${selectedColor === "blue" ? "ring-2 ring-[#1E3A8A] ring-offset-2" : ""}`}
    style={{ backgroundColor: "#1E3A8A" }}
    title="गहरा नीला"
  />

              <button
    onClick={() => setSelectedColor("yellow")}
    className={`relative w-6 h-6 rounded-full transition-transform hover:scale-110 shadow-xs ${selectedColor === "yellow" ? "ring-2 ring-[#CA8A04] ring-offset-2" : ""}`}
    style={{ backgroundColor: "#CA8A04" }}
    title="मस्टर्ड पीला"
  />

              <button
    onClick={() => setSelectedColor("red")}
    className={`relative w-6 h-6 rounded-full transition-transform hover:scale-110 shadow-xs ${selectedColor === "red" ? "ring-2 ring-[#BE185D] ring-offset-2" : ""}`}
    style={{ backgroundColor: "#BE185D" }}
    title="लाल मखमली"
  />

              <button
    onClick={() => setSelectedColor("ivory")}
    className={`relative w-6 h-6 rounded-full transition-transform hover:scale-110 shadow-xs border border-[#bdcbb5] ${selectedColor === "ivory" ? "ring-2 ring-[#006c00] ring-offset-2" : ""}`}
    style={{ backgroundColor: "#F3F4F6" }}
    title="श्वेत-हाथीदांत"
  />
            </div>
          </div>}
          <div>
          </div>
        </div>
          {displayDropDownAndUpIcons && <div className="flex flex-col justify-end mr-[40px] mb-[15px] md:mr-[74px] md:mb-[20px]">
            <button onClick={() => setOpenColorOption((e) => !e)}>
             {openColorOption ? <ChevronUp size={22}/> : <ChevronDown size={22}/>}
            </button>
          </div>}
      </section>

      {
    /* Garments Lookbook Grid */
  }
      <section className="w-full px-6 sm:px-6 lg:px-12 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto">
          {filteredGarments.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {filteredGarments.map((garment) => <div
    key={garment.id}
    className="group flex flex-col bg-white rounded-2xl p-3.5 sm:p-4 shadow-xs hover:shadow-xl transition-all duration-300 border border-[#bdcbb5]/30"
  >
                  {
    /* Card Image */
  }
                  <div
    onClick={() => onSelectGarment(garment)}
    className="cursor-pointer relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#dcf5d6]"
  >
                    <img
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    alt={garment.name}
    src={garment.mainImage}
  />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-[#006c00] font-label-sm font-semibold shadow-xs">
                        {garment.tags[0] || "\u0939\u0925\u0915\u0930\u0918\u093E"}
                      </span>
                      {garment.tags[1] && <span className="px-2.5 py-0.5 rounded-full bg-[#b8f0c2]/90 text-[#1e502f] font-label-sm font-medium">
                          {garment.tags[1]}
                        </span>}
                    </div>
                  </div>

                  {
    /* Card Details */
  }
                  <div className="flex flex-col mt-4 px-1 pb-1 flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label-sm text-[#48624b] text-[11px]">
                          {garment.origin.split(",")[0]}
                        </span>

                        {
    /* Colorway preview dots */
  }
                        <div className="flex items-center gap-1.5" title="उपलब्ध रंग">
                          {garment.colors.map((c) => <span
    key={c.id}
    className="w-3 h-3 rounded-full border border-white shadow-xs"
    style={{ backgroundColor: c.hex }}
    title={c.name}
  />)}
                        </div>
                      </div>

                      <h3
    onClick={() => onSelectGarment(garment)}
    className="cursor-pointer font-headline-sm text-[#0c200d] font-bold text-[19px] mt-1 group-hover:text-[#006c00] transition-colors line-clamp-1"
  >
                        {garment.name}
                      </h3>

                      <p className="font-body-sm text-[#3e4a39] line-clamp-2 mt-1.5 leading-relaxed text-[13px]">
                        {garment.description}
                      </p>
                    </div>

                    {
    /* Card Actions */
  }
                    <div className="flex flex-col gap-2 mt-5 pt-3 border-t border-[#bdcbb5]/30">
                      <button
    onClick={() => onSelectGarment(garment)}
    className="w-full py-2.5 rounded-lg bg-[#dcf5d6] text-[#0c200d] hover:bg-[#b8f0c2] hover:text-[#00210c] transition-colors font-label-md font-semibold flex items-center justify-center gap-2"
  >
                        <span className="material-symbols-outlined text-[18px]">visibility</span>
                        <span>विवरण व रंग देखें</span>
                      </button>

                      <a
    className="w-full py-2 rounded-lg bg-[#e1fbdc]/60 text-[#48624b] hover:text-[#006c00] font-label-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
    href={`https://wa.me/919876543210?text=${encodeURIComponent(
      `\u0928\u092E\u0938\u094D\u0924\u0947 \u0935\u093E\u0928\u094D\u092F\u093E, \u092E\u0948\u0902 '${garment.name}' \u0915\u0947 \u0935\u093F\u0937\u092F \u092E\u0947\u0902 \u092A\u0942\u091B\u0924\u093E\u091B \u0915\u0930\u0928\u093E \u091A\u093E\u0939\u0924\u093E/\u091A\u093E\u0939\u0924\u0940 \u0939\u0942\u0901\u0964`
    )}`}
    rel="noopener noreferrer"
    target="_blank"
  >
                        <span className="material-symbols-outlined text-[16px]">chat</span>
                        <span>व्हाट्सएप पूछताछ</span>
                      </a>
                    </div>
                  </div>
                </div>)}
            </div> : (
    /* Empty State */
    <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-[#bdcbb5]/30 p-8">
              <span className="material-symbols-outlined text-[52px] text-[#48624b] mb-3">
                inventory_2
              </span>
              <h4 className="font-headline-md text-[#0c200d] font-bold text-[22px]">
                कोई परिधान नहीं मिला
              </h4>
              <p className="font-body-md text-[#3e4a39] max-w-md mt-1">
                कृपया फ़िल्टर रीसेट करें या भिन्न फैब्रिक एवं रंग का चयन करें।
              </p>
              <button
      onClick={resetAllFilters}
      className="mt-5 px-6 py-2.5 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800] transition-colors shadow-xs"
    >
                समस्त फ़िल्टर हटाएं
              </button>
            </div>
  )}
        </div>
      </section>
      <section>
         <SidewayScrollSection
                id="dupatta-section"
                badgeText="हथकरघा दुपट्टा संग्रह"
                badgeIcon="dry_cleaning"
                title="दुपट्टा संकलन: 2.5 मीटर का राजसी पल्ला"
                subtitle="चंदेरी, बनारसी, ऑर्गेंज़ा व कलमकारी सिल्क की अनुपम छटा"
                // description="पारंपरिक सूट, अनारकली और लहंगों के साथ शालीनता बढ़ाने वाले शुद्ध हथकरघा दुपट्टे। तीर के निशान या उंगली से दोनों तरफ साइड-वे स्क्रॉल करके संपूर्ण संकलन देखें।"
                products={DUPATTA_COLLECTION}
                bgGradient="bg-white"
                onOpenProductModal={handleOpenShowcaseProduct}
                onOpenBookingModal={(title) => onOpenBookingModal?.(title)}
              />
        
              {/* ========================================================
                  2. LADIES BRA SIDEWAY SCROLL SHOWCASE (ब्रा संकलन)
                  ======================================================== */}
              <SidewayScrollSection
                id="bra-section"
                badgeText="लेडीज ब्रा संकलन • इंटिमेट कम्फर्ट"
                badgeIcon="favorite"
                title="ब्रा संकलन: शुद्ध आराम व प्राकृतिक सहारा"
                subtitle="200% वायर-फ्री, सांस लेने योग्य ऑर्गेनिक कॉटन व सीमलेस"
                // description="संवेदनशील भारतीय त्वचा के लिए शून्य खिंचाव और पूरे दिन असहजता से मुक्ति। शुद्ध सूती, टी-शर्ट सीमलेस, और लाउंज ब्रॅलेट्स का विशेष अलग संग्रह।"
                products={BRA_COLLECTION}
                bgGradient="bg-[#f7fcf5]"
                onOpenProductModal={handleOpenShowcaseProduct}
                onOpenBookingModal={(title) => onOpenBookingModal?.(title)}
              />
        
              {/* ========================================================
                  3. LADIES PANTIES SIDEWAY SCROLL SHOWCASE (पैंटीज़ संकलन)
                  ======================================================== */}
              <SidewayScrollSection
                id="panties-section"
                badgeText="लेडीज पैंटीज़ संकलन • दैनिक शालीनता"
                badgeIcon="health_and_safety"
                title="पैंटीज़ संकलन: सीमलेस, बैम्बू कॉटन व ब्रीथेबल ब्रीफ्स"
                subtitle="200% प्योर कॉटन गसेट • नो-पैंटी-लाइन • फेदर-सॉफ्ट वेस्टबैंड"
                // description="दिनभर की ताजगी और कोमलता के लिए। हिपस्टर, एंटी-चेफिंग बॉय शॉर्ट्स, और हाई-वेस्ट जेंटल टमी स्मूथिंग पैंटीज़ - ब्रा और पैंटी दोनों अलग-अलग समर्पित श्रेणियों में।"
                products={PANTIES_COLLECTION}
                bgGradient="bg-white"
                onOpenProductModal={handleOpenShowcaseProduct}
                onOpenBookingModal={(title) => onOpenBookingModal?.(title)}
              />
        
              {/* (Your existing customer reviews & shop location map follow here) */}
        
              {/* Global Interactive Showcase Product Modal */}
              <ShowcaseProductModal
                product={selectedShowcaseProduct}
                isOpen={isShowcaseModalOpen}
                onClose={() => setIsShowcaseModalOpen(false)}
                onOpenBookingModal={(title) => {
                  setIsShowcaseModalOpen(false);
                  onOpenBookingModal?.(title);
                }}
              />

      </section>
      {
    /* Atelier Special Limited Edition Banner */
  }
      {/* <section className="w-full sm:px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto rounded-2xl bg-[#dcf5d6] p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-xs border border-[#bdcbb5]/40">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#b8f0c2]/50 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#006c00] text-[22px]">spa</span>
                <span className="font-label-md text-[#006c00] font-bold tracking-wider uppercase">
                  विरासत संस्करण
                </span>
              </div>
              <h2 className="font-headline-lg text-[#0c200d] font-bold text-[24px] sm:text-[30px]">
                सीमित संस्करण: प्राकृतिक रूप से रंगे पारंपरिक वस्त्र
              </h2>
              <p className="font-body-xl text-[#3e4a39] mt-3 max-w-2xl leading-relaxed text-[15px] sm:text-[17px]">
                नील की पत्तियों, मजीठ की जड़ों, अनार के छिलके और हरड़ के अर्क से सराबोर खादी एवं मलबरी सिल्क के
                केवल १५ विशेष संग्रह। रासायनिक रंगों से पूर्णतः मुक्त, त्वचा के प्रति स्नेहिल और प्रकृति के
                अनुकूल।
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6">
                <div className="flex items-center gap-2 bg-white/80 px-3.5 py-2 rounded-lg border border-[#bdcbb5]/30">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#006c00]" />
                  <span className="font-body-sm text-[#0c200d] font-medium">रासायनिक मुक्त रंगाई</span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 px-3.5 py-2 rounded-lg border border-[#bdcbb5]/30">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#006c00]" />
                  <span className="font-body-sm text-[#0c200d] font-medium">
                    एकल बुनकर पहचान पत्र
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white/80 px-3.5 py-2 rounded-lg border border-[#bdcbb5]/30">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#006c00]" />
                  <span className="font-body-sm text-[#0c200d] font-medium">सीमित संख्या मुद्रण</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-full max-w-sm rounded-2xl overflow-hidden bg-white p-3 shadow-md border border-[#bdcbb5]/30">
                <img
    className="w-full h-48 object-cover rounded-xl"
    alt="प्राकृतिक रंगशाला अभिलेख"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWwoTr3tK7LzSMPxaC9NxL4SbnrB9Fo8fTPt2MfwvBV4pD0mu8EuRU-buuxCVnMNVef9of7viCyNhwnTSAqZ2oObymnbhyXi8BVFEEgWqiCzTSndgc72IDNXabTk0GT9mNKTRyo5KIWhcCSgBS0H9HkINnNaIz0sc7u61x0EAv78qEjZsNoD2P5GXbgT1J5R9d5Z24XiceW7Y61Q1MsQI-ODY36jHA9OW-QRbz2o78gIpZGypINXYF"
  />
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="font-label-sm text-[#48624b]">प्राकृतिक रंगशाला अभिलेख</span>
                  <span className="font-label-sm text-[#006c00] font-bold">संस्करण २०२४</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {
    /* Showroom Booking CTA Strip */
  }
      <section className="w-full px-4 sm:px-6 lg:px-12 pt-10 lg:py-14">
        <div className="max-w-7xl mx-auto rounded-2xl bg-white p-6 sm:p-10 lg:p-12 shadow-sm border border-[#bdcbb5]/40 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-start gap-5 max-w-2xl">
            <div className="w-14 h-14 rounded-2xl bg-[#dcf5d6] flex items-center justify-center shrink-0 text-[#006c00]">
              <span className="material-symbols-outlined text-[28px]">storefront</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-[#48624b] uppercase tracking-widest font-semibold">
               आपकी अपनी कपड़ों की दुकान
              </span>
              <h3 className="font-headline-md text-[#0c200d] font-bold mt-1 text-[20px] sm:text-[24px]">
                 आपकी पसंद के कपड़े, आपके अपने मुस्तफाई कलेक्शन में।
              </h3>
              <p className="font-body-md text-[#3e4a39] mt-2 leading-relaxed">
               चाहे आपको रेडीमेड कपड़े चाहिए हों या अपनी पसंद के अनुसार सिलवाने के लिए कपड़े के पीस, मुस्तफाई कलेक्शन पर उपलब्ध विकल्प देखें और अपनी अगली खरीदारी के लिए हमारी दुकान पर पधारें।

बटन
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
            <button
    onClick={onOpenBookingModal}
    className="w-full md:w-auto px-7 py-3.5 rounded-lg bg-[#006c00] hover:bg-[#008800] text-white font-label-lg font-semibold shadow-sm transition-all flex items-center justify-center gap-2"
  >
              <span className="material-symbols-outlined text-[20px]">calendar_today</span>
              <span>हमारी दुकान पर आएँ</span>
            </button>
          </div>
        </div>
      </section>
    </div>;
};
