import { useState } from "react";
import { SHADE_CATALOG, GARMENTS } from "../data/garments";
import { ShopLocationMap } from "../components/ShopLocationMap";
import {
  DUPATTA_COLLECTION,
  BRA_COLLECTION,
  PANTIES_COLLECTION,
} from '../data/showCaseData';
import { SidewayScrollSection } from '../components/SidewayScrollSection.jsx';
import { ShowcaseProductModal } from "../components/ShowcaseProductModel.jsx";

export const HomeScreen = ({
  onNavigateToCollection,
  onNavigateToAbout,
  onViewGarmentDetail,
  onOpenBookingModal,
  onOpenGarmentModal
}) => {
  const [selectedShadeKey, setSelectedShadeKey] = useState("panna");
  const [isFading, setIsFading] = useState(false);
  const activeShade = SHADE_CATALOG[selectedShadeKey];
  const handleSelectShade = (shadeKey) => {
    if (shadeKey === selectedShadeKey) return;
    setIsFading(true);
    setTimeout(() => {
      setSelectedShadeKey(shadeKey);
      setIsFading(false);
    }, 150);
  };

 // Modal state
  const [selectedShowcaseProduct, setSelectedShowcaseProduct] = useState(null);
  const [isShowcaseModalOpen, setIsShowcaseModalOpen] = useState(false);

  const handleOpenShowcaseProduct = (product) => {
    setSelectedShowcaseProduct(product);
    setIsShowcaseModalOpen(true);
  };

  return <div className="flex flex-col w-full bg-[#ebffe5]">
      {
    /* Top Atmospheric Banner & Hero Lookbook Intro */
  }
      <section className="relative w-full overflow-hidden bg-[#ebffe5] pt-7 max-sm:px-2 sm:px-4 lg:pt-11 pb-16 lg:pb-18">
        <div className="lg:max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-6">

          {
    /* Hero Header & Magazine Layout */
  }
          <div className="grid grid-cols-1 lg:grid-cols-14 xl:grid-cols-13 gap-14 xl:gap-12 items-center">
            {
    /* Left Editorial Text Column */
  }
            <div className="lg:col-span-6 flex flex-col space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#b8f0c2]/70 w-fit">
                <span
    className="material-symbols-outlined text-[16px] text-[#006c00]"
    style={{ fontVariationSettings: "'FILL' 1" }}
  >
                  eco
                </span>
                <span className="font-label-sm text-[#1e502f] font-semibold">
                  लड़कियों और महिलाओं के लिए
                </span>
              </div>

              <h1 className="lg:text-[26px] font-display-hero  text-[#0c200d] tracking-tight leading-tight">
                आपकी पसंद, आपके अंदाज़ के खूबसूरत कपड़े
              </h1>

              <p className="font-body-xl text-[#3e4a39] leading-relaxed max-w-xl">
               मुस्तफाई कलेक्शन में पाएँ लड़कियों और महिलाओं के लिए खूबसूरत रेडीमेड कपड़े और अपनी पसंद के अनुसार सिलवाने के लिए सूती कपड़ों सहित विभिन्न प्रकार के कपड़े के पीस। अपनी जरूरत और बजट के अनुसार चुनें अपने पसंदीदा कपड़े, उचित कीमतों पर।
              </p>

              {
    /* Showcase Action Buttons */
  }
              <div className="flex flex-wrap items-center gap-4">
                <button
    onClick={onNavigateToCollection}
    className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg bg-[#006c00] text-white font-label-lg shadow-sm hover:bg-[#008800] active:scale-[0.98] transition-all"
  >
                  <span>नया कलेक्शन देखें</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                </button>
                {/* oppointment booking button*/}
                {/* <button
    onClick={onOpenBookingModal}
    className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg bg-[#e1fbdc] text-[#006c00] font-label-lg shadow-sm hover:bg-[#d6efd0] active:scale-[0.98] transition-all font-semibold"
  >
                  <span className="material-symbols-outlined text-[18px]">event</span>
                  <span>शोरूम अपॉइंटमेंट लें</span>
                </button> */}
              </div>

              {
    /* Trust Badges Strip */
  }
              <div className="pt-2 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/85 shadow-xs border border-[#bdcbb5]/30">
                  <span className="font-label-md text-[#006c00] font-bold">अच्छे कपड़ों का चयन</span>
                  <span className="font-label-sm text-[#3e4a39]">आपकी जरूरत को प्राथमिकता</span>
                </div>
                {/* <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/85 shadow-xs border border-[#bdcbb5]/30">
                  <span className="font-label-md text-[#006c00] font-bold">हस्तनिर्मित</span>
                  <span className="font-label-sm text-[#3e4a39]">पारंपरिक हथकरघा बुनाई</span>
                </div> */}
                <div className="flex flex-col gap-1 p-3 rounded-xl bg-white/85 shadow-xs border border-[#bdcbb5]/30">
                  <span className="font-label-md text-[#006c00] font-bold">अपनी पसंद के कपड़े</span>
                  <span className="font-label-sm text-[#3e4a39]">रेडीमेड और सिलवाने के विकल्प</span>
                </div>
              </div>
            </div>

            {
    /* Right Hero Lookbook Bento Imagery */
  }
            <div className="lg:col-start-9 lg:col-span-6 xl:col-start-8 xl:col-span-6 relative">
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-[#b8f0c2]/50 rounded-full blur-3xl pointer-events-none" />

              <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end relative z-10">
                {
    /* Hero Tall Editorial Image */
  }
                <div className="col-span-7 flex flex-col gap-3">
                  <div
    onClick={() => onOpenGarmentModal(GARMENTS[0])}
    className="cursor-pointer relative overflow-hidden rounded-2xl shadow-lg bg-white aspect-[4/5] group border border-[#bdcbb5]/30"
  >
                    <img
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    alt="वान्या हरित संकलन - टसर सिल्क ट्यूनिक"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCn6fN2hDewo1aZ4ATFJIDONBqhZQ-ysqaly8XZMfb040XMG-XKSrwdC-NTRu3eFrGIQRngLX8RLDBLSCRkBS3fbB3BJzbk0BpMGOPKL973KgX1CkNPhXe5b2L4vbO63IIhRh3wcYzambooN9n3Mn8k1gZhsOEgF95wxxgJiea6TbJxbJv8xDRYIGzA7tHnTC00fX7w92v1DZWf0M0hS_bmCl2Ivse56noPKy6Q0pfuQZaOJbaLGhm0"
  />
                    <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[#213521]/85 via-[#213521]/30 to-transparent text-[#dff8d9]">
                      <span className="font-label-sm uppercase tracking-wider block opacity-90 text-[11px]">
                        लड़कियों और महिलाओं के लिए
                      </span>
                      <span className="font-headline-sm text-white font-medium text-[18px]">
                       खूबसूरत रेडीमेड कलेक्शन
                      </span>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 rounded-xl bg-white shadow-xs flex items-center justify-between border border-[#bdcbb5]/30">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#006c00]/10 flex items-center justify-center text-[#006c00]">
                        <span className="material-symbols-outlined text-[18px]">verified</span>
                      </div>
                      <div>
                        <p className="font-label-md text-[#0c200d] font-bold leading-tight">
                          गुणवत्ता का ध्यान
                        </p>
                        <p className="font-label-sm text-[#6e7b68]">कपड़ों के चयन में सावधानी</p>
                      </div>
                    </div>
                    {/* <span className="font-label-sm text-[#006c00] uppercase font-bold tracking-wider">
                      संस्करण #०४
                    </span> */}
                  </div>
                </div>

                {
    /* Offset Secondary Vertical Stack */
  }
                <div className="col-span-5 flex flex-col gap-3 sm:gap-4 -mb-3 sm:-mb-4">
                  <div className="relative overflow-hidden rounded-xl shadow-md bg-white aspect-square group border border-[#bdcbb5]/30">
                    <img
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    alt="हथकरघा बुनाई धागा"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYeaYkB4dWuB4xrL_j8OtQNMyKfIThiHzlTOLU-q2vfUE0hEDawtb90_RDjDgypmOQF6_FY-epOnTIz1z2AOta8JhORhet2poYV9sWkPNAZcKgcDtZkNZF-Dju3J1L3ntW44K9gR3RHIXIbaJdrvMQ6Qa4MMLdpGqpS4kEjvkI58YeUy0sCrxzGpFhckNhcHwsS17bmYxisI6ksWTLrKvWF77cEsVjMRwpFUlI-QerlxCMej00Xwvb"
  />
                    <div className="absolute top-2.5 right-2.5 bg-white/90 px-2.5 py-1 rounded-full shadow-xs">
                      <span className="font-label-sm text-[#006c00] font-semibold text-[10px]">
                        सूती कपड़ों के विकल्प
                      </span>
                    </div>
                  </div>

                  <div
    onClick={() => onOpenGarmentModal(GARMENTS[1])}
    className="cursor-pointer relative overflow-hidden rounded-xl shadow-md bg-white aspect-[3/4] group border border-[#bdcbb5]/30"
  >
                    <img
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    alt="हाथीदांत खादी साड़ी"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOTpTUdGRPq0AKop54MAWot5LRo3FOXjqihcRJRf9WEoxLdFsq4xo9cTF879gFlfCBFlcPPGAUrosAalscxbwe2L6PA4pm82xQUqAJ3J6ocLQla0q9SG1k6QxUyxSH_Uk0QsEPpvc88qDfiW3vY_v4sp2GRGShuzku6PMvi_O7uoWSYy6NTOsecEg1yLbIEcoU_lczf2qO58ahRc4j9Hu3jR-bNlbMZQe2yEUBYR1bNt7PcNSjemPu"
  />
                    <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-lg shadow-xs">
                      <span className="font-label-sm text-[#0c200d] font-medium text-[11px]">
                        अपनी पसंद के अनुसार कपड़े चुनें
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {
    /* Curated Categories / वस्त्र श्रेणियां */
  }
      <section className="w-full max-sm:px-2 sm:px-4 py-16 lg:py-24 bg-white" id="collection-categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {
    /* Section Header */
  }
          <div className="flex flex-col forHomePageSectionHeader:items-center md:justify-start md:flex-row md:items-end justify-between  mb-12 lg:mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#006c00] font-label-md mb-2">
                <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                <span>हमारी खास पेशकश</span>
              </div>
              <h2 className="font-headline-xl text-[#0c200d] font-semibold tracking-tight text-[28px] sm:text-[36px]">
                हर पसंद के लिए खूबसूरत कपड़ों का संग्रह
              </h2>
              <p className="font-body-md text-[#3e4a39] mt-2 max-w-xl">
               मुस्तफाई कलेक्शन में लड़कियों और महिलाओं के लिए रेडीमेड कपड़े, आरामदायक सूती कपड़े और अपनी पसंद के अनुसार सिलवाने के लिए कपड़े के पीस उपलब्ध हैं। अपने स्टाइल और बजट के अनुसार मनपसंद कपड़े चुनें।
              </p>
            </div>
            {/* collection quantity count */}
            {/* <div className="flex items-center gap-2 self-start md:self-auto">
              <span className="font-label-md text-[#48624b]">कुल प्रदर्शित संकलन:</span>
              <span className="font-label-lg font-bold text-[#006c00] px-3.5 py-1 rounded-full bg-[#dcf5d6]">
                २४ विशिष्ट कृतियां
              </span>
            </div> */}
          </div>

          {
    /* 4 Core Showcase Cards */
  }
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
            {
    /* Card 1 */
  }
            <div className="flex flex-col bg-[#e1fbdc]/50 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow group border border-[#bdcbb5]/30">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#c8e1c3]">
                <img
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    alt="राजसी सिल्क और चंदेरी"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYAFw1wOQhPqujBklyOlrW-MY8MK7YrI81xvRW3o6XY_7k7NHjebc5iMNTLkuHdxZpajk9wAQhIHWVuui_N3-T3F-C_yz6X0Uee90wBKnLXCGXZXLydo3ZvGcRDaIZfvj5eJ0idRopt52gZfpy8HdyuAilIsxsAtqQAMjfU6Yc-oq9cCWiC0VaW4kX21JXk95T_hysW8g1JMhZxtNvhpx6Ep0iML8d5P_g6sKvW65ztsdW_g1agQT8"
  />
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-white/95 font-label-sm text-[#006c00] font-semibold shadow-xs">
                    शाही धरोहर
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <h3 className="font-headline-sm text-[#0c200d] font-semibold text-[20px]">
                    राजसी सिल्क और चंदेरी
                  </h3>
                  <p className="font-body-sm text-[#3e4a39] mt-1.5 leading-relaxed">
                    शुद्ध रेशम और सोने-चांदी के जरी तारों से अलंकृत अद्वितीय परिधान, राजसी गरिमा का प्रतीक।
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-[#bdcbb5]/30">
                <div className="flex flex-row lg:flex-col  gap-2 item-center gap-3">
                   <span className="font-label-sm text-[#48624b]">उपलब्ध रंग</span>
                   <div className="flex flex-row gap-2">
                      <span className="h-[14px] w-[14px] rounded-full bg-red-500"></span>
                      <span className="h-[14px] w-[14px] rounded-full bg-blue-500"></span>
                      <span className="h-[14px] w-[14px] rounded-full bg-green-500"></span>
                      <span className="h-[14px] w-[14px] rounded-full bg-yellow-500"></span>
                   </div>
                </div>
                 <button
    onClick={() => onOpenGarmentModal(GARMENTS[0])}
    className="inline-flex items-center lg:self-end gap-1.5 text-[#006c00] font-label-md font-semibold hover:underline underline-offset-4"
  >
                    <span className="">विवरण देखें</span>
                    <span className="material-symbols-outlined text-[16px]">north_east</span>
                  </button>
                </div>
              </div>
            </div>

            {
    /* Card 2 */
  }
            <div className="flex flex-col bg-[#e1fbdc]/50 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow group border border-[#bdcbb5]/30">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#c8e1c3]">
                <img
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    alt="हस्तनिर्मित लिनन व कॉटन"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDqKCJvLtGxDwTrlWFJHX9IxyHx0sOWYIUO8YLJ7uwxhJPMlhxJF-x5ZECVX0QrOTgouadppXug17tLDMKfyrq2XqOAthPeGEjilAPFRZd0LhXgx6U9GZqwPgJMjIkrPDA70ylo1s97_-nNOsoL7iNoongHI1dkiQZp9lyLSqYWFw19FZCzfOaE8JgOkBLJnUbpE0lZPAB1KwQgqaF_JH24dW5gELjQHaPO-zagIIJuVda48GxgWj-"
  />
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-white/95 font-label-sm text-[#006c00] font-semibold shadow-xs">
                    शुद्ध सांस लेता कपड़ा
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <h3 className="font-headline-sm text-[#0c200d] font-semibold text-[20px]">
                    हस्तनिर्मित लिनन व कॉटन
                  </h3>
                  <p className="font-body-sm text-[#3e4a39] mt-1.5 leading-relaxed">
                    हल्के, आरामदायक और त्वचा के अनुकूल सौम्य परिधान जो भारतीय ग्रीष्मकाल को शीतल बनाते हैं।
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-[#bdcbb5]/30">
                  <div className="flex flex-row lg:flex-col  gap-2 item-center gap-3">
                    <span className="font-label-sm text-[#48624b]">उपलब्ध रंग</span>
                    <div className="flex flex-row gap-2">
                        <span className="h-[14px] w-[14px] rounded-full bg-red-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-blue-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-green-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-yellow-500"></span>
                    </div>
                   </div>
                  <button
    onClick={() => onOpenGarmentModal(GARMENTS[1])}
    className="inline-flex items-center lg:self-end  gap-1.5 text-[#006c00] font-label-md font-semibold hover:underline underline-offset-4"
  >
                    <span>विवरण देखें</span>
                    <span className="material-symbols-outlined text-[16px]">north_east</span>
                  </button>
                </div>
              </div>
            </div>

            {
    /* Card 3 */
  }
            <div className="flex flex-col bg-[#e1fbdc]/50 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow group border border-[#bdcbb5]/30">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#c8e1c3]">
                <img
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    alt="उत्सव व विशेष अवसर"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHrqr9FkZfLAEMcFR52DzJf4rn_hvRNf2oDvGqyMeBMzCFGv-g_ng674W20ISaOvE0hHu7XnjwC-r5YtXrgNOIPVtiYVD_xJay03YBhF3heSlHtZOgudjUKf7aY1GGYCz2yrtOMD7Nx9BwU_EPgvKk-ruV8oyZzKh9Mn4BmIiAmsxiMPYv8602GtHn8MUqS7wWL-RhGBP9GrUYzZHjLWWisG8CECN4kMM0jOzbk7WO0H3jsY_jjfSl"
  />
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-white/95 font-label-sm text-[#006c00] font-semibold shadow-xs">
                    त्योहार व उत्सव
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <h3 className="font-headline-sm text-[#0c200d] font-semibold text-[20px]">
                    उत्सव व विशेष अवसर
                  </h3>
                  <p className="font-body-sm text-[#3e4a39] mt-1.5 leading-relaxed">
                    त्योहारों के उल्लास को दर्शाते हुए समृद्ध रंगों, कढ़ाई और बारीक हस्तकला से सजे अनूठे परिधान।
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-[#bdcbb5]/30">
                 <div className="flex flex-row lg:flex-col  gap-2 item-center gap-3">
                    <span className="font-label-sm text-[#48624b]">उपलब्ध रंग</span>
                    <div className="flex flex-row gap-2">
                        <span className="h-[14px] w-[14px] rounded-full bg-red-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-blue-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-green-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-yellow-500"></span>
                    </div>
                  </div>
                  <button
    onClick={() => onOpenGarmentModal(GARMENTS[2])}
    className="inline-flex items-center lg:self-end  gap-1.5 text-[#006c00] font-label-md font-semibold hover:underline underline-offset-4"
  >
                    <span>विवरण देखें</span>
                    <span className="material-symbols-outlined text-[16px]">north_east</span>
                  </button>
                </div>
              </div>
            </div>

            {
    /* Card 4 */
  }
            <div className="flex flex-col bg-[#e1fbdc]/50 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow group border border-[#bdcbb5]/30">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#c8e1c3]">
                <img
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
    alt="दैनिक शालीन परिधान"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2a-6zGHvWVSp53Xkr026oo4y7bwLa916643DLEB3RowdMK_bIzw_30OhrNI6sLcZRohMDoHARJDG25F4ii58rNf1nQKJjokx1w_mo9wyIla-qNrs_f4OdWJNe8vdMiDZoIErDyRnWCs99kfLYOIcC8-bBxiVCsGLlrx2lkGYmVrAWQDBUa88LiT_Tk_c_zPfHaz5IbU8wH-4hohNMVw1vrVRE_fzYUExbLA3WvOQKXaT3TdsQDK66"
  />
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-white/95 font-label-sm text-[#006c00] font-semibold shadow-xs">
                    नित्य शालीनता
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <h3 className="font-headline-sm text-[#0c200d] font-semibold text-[20px]">
                    दैनिक शालीन परिधान
                  </h3>
                  <p className="font-body-sm text-[#3e4a39] mt-1.5 leading-relaxed">
                    कार्यालय और अनौपचारिक मुलाकातों के लिए सूक्ष्म कसीदाकारी और सौम्य शेड्स से युक्त सरल परिधान।
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-[#bdcbb5]/30">
                 <div className="flex flex-row lg:flex-col gap-2 item-center gap-3">
                    <span className="font-label-sm text-[#48624b]">उपलब्ध रंग</span>
                    <div className="flex flex-row gap-2">
                        <span className="h-[14px] w-[14px] rounded-full bg-red-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-blue-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-green-500"></span>
                        <span className="h-[14px] w-[14px] rounded-full bg-yellow-500"></span>
                    </div>
                  </div>
                  <button
    onClick={() => onOpenGarmentModal(GARMENTS[4])}
    className="inline-flex items-center lg:self-end  gap-1.5 text-[#006c00] font-label-md font-semibold hover:underline underline-offset-4"
  >
                    <span>विवरण देखें</span>
                    <span className="material-symbols-outlined text-[16px]">north_east</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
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
    /* Interactive 'रंगों की विविधता' (Color Symphony Showcase) */
  }
      <section className="w-full max-sm:px-2 sm:px-4 py-16 lg:py-24 bg-[#ebffe5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="bg-white rounded-2xl p-6 sm:p-10 lg:p-14 shadow-sm border border-[#bdcbb5]/40">
            <div className="grid grid-cols-1 lg:grid-cols-9 gap-10 lg:gap-14 items-center">
              {
    /* Text & Dynamic Swatch Controls */
  }
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#b8f0c2]/50 text-[#006c00] w-fit">
                  <span className="material-symbols-outlined text-[16px]">palette</span>
                  <span className="font-label-sm font-semibold">प्राकृतिक सुंदरता</span>
                </div>

                <div>
                  <h2 className="font-headline-xl text-[#0c200d] font-semibold tracking-tight text-[26px] sm:text-[32px]">
                    हर रंग में बसे भारतीय परंपरा के रंग
                  </h2>
                  <p className="font-body-md text-[#3e4a39] mt-3 leading-relaxed">
                    हमारे खूबसूरत परिधानों के साथ अपनाएँ परंपरा और आधुनिकता का अनूठा संगम। आकर्षक रंगों, बेहतरीन कपड़ों और शानदार कारीगरी से सजे कलेक्शन में पाएँ अपने अंदाज़ की नई पहचान।
                  </p>
                </div>

                {
    /* Clickable Natural Swatches (Changes State on Click!) */
  }
                <div className="flex flex-col gap-3 pt-1">
                  <span className="font-label-md text-[#0c200d] font-semibold">
                    अपना पसंदीदा रंग चुनें (प्रीव्यू के लिए क्लिक करें):
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    {
    /* Swatch 1: Emerald / Panna */
  }
                    <button
    onClick={() => handleSelectShade("panna")}
    className={`group flex flex-col items-center gap-1.5 focus:outline-none transition-all ${selectedShadeKey === "panna" ? "scale-105" : "opacity-60 hover:opacity-100"}`}
  >
                      <div
    className={`w-11 h-11 rounded-full p-0.5 transition-all ${selectedShadeKey === "panna" ? "ring-3 ring-[#006c00] ring-offset-2" : "border border-[#bdcbb5]"}`}
  >
                        <div className="w-full h-full rounded-full bg-[#006c00]" />
                      </div>
                      <span
    className={`font-label-sm ${selectedShadeKey === "panna" ? "text-[#006c00] font-bold" : "text-[#3e4a39]"}`}
  >
                        पन्ना हरा
                      </span>
                    </button>

                    {
    /* Swatch 2: Gerua / Ochre */
  }
                    <button
    onClick={() => handleSelectShade("gerua")}
    className={`group flex flex-col items-center gap-1.5 focus:outline-none transition-all ${selectedShadeKey === "gerua" ? "scale-105" : "opacity-60 hover:opacity-100"}`}
  >
                      <div
    className={`w-11 h-11 rounded-full p-0.5 transition-all ${selectedShadeKey === "gerua" ? "ring-3 ring-[#bf5723] ring-offset-2" : "border border-[#bdcbb5]"}`}
  >
                        <div className="w-full h-full rounded-full bg-[#bf5723]" />
                      </div>
                      <span
    className={`font-label-sm ${selectedShadeKey === "gerua" ? "text-[#bf5723] font-bold" : "text-[#3e4a39]"}`}
  >
                        गेरुआ
                      </span>
                    </button>

                    {
    /* Swatch 3: Neel / Indigo */
  }
                    <button
    onClick={() => handleSelectShade("neel")}
    className={`group flex flex-col items-center gap-1.5 focus:outline-none transition-all ${selectedShadeKey === "neel" ? "scale-105" : "opacity-60 hover:opacity-100"}`}
  >
                      <div
    className={`w-11 h-11 rounded-full p-0.5 transition-all ${selectedShadeKey === "neel" ? "ring-3 ring-[#1b3d54] ring-offset-2" : "border border-[#bdcbb5]"}`}
  >
                        <div className="w-full h-full rounded-full bg-[#1b3d54]" />
                      </div>
                      <span
    className={`font-label-sm ${selectedShadeKey === "neel" ? "text-[#1b3d54] font-bold" : "text-[#3e4a39]"}`}
  >
                        नील
                      </span>
                    </button>

                    {
    /* Swatch 4: Haldi / Turmeric */
  }
                    <button
    onClick={() => handleSelectShade("haldi")}
    className={`group flex flex-col items-center gap-1.5 focus:outline-none transition-all ${selectedShadeKey === "haldi" ? "scale-105" : "opacity-60 hover:opacity-100"}`}
  >
                      <div
    className={`w-11 h-11 rounded-full p-0.5 transition-all ${selectedShadeKey === "haldi" ? "ring-3 ring-[#cca019] ring-offset-2" : "border border-[#bdcbb5]"}`}
  >
                        <div className="w-full h-full rounded-full bg-[#cca019]" />
                      </div>
                      <span
    className={`font-label-sm ${selectedShadeKey === "haldi" ? "text-[#cca019] font-bold" : "text-[#3e4a39]"}`}
  >
                        हल्दी पीला
                      </span>
                    </button>

                    {
    /* Swatch 5: Ivory / Shwet */
  }
                    <button
    onClick={() => handleSelectShade("shwet")}
    className={`group flex flex-col items-center gap-1.5 focus:outline-none transition-all ${selectedShadeKey === "shwet" ? "scale-105" : "opacity-60 hover:opacity-100"}`}
  >
                      <div
    className={`w-11 h-11 rounded-full p-0.5 transition-all ${selectedShadeKey === "shwet" ? "ring-3 ring-[#48624b] ring-offset-2" : "border border-[#bdcbb5]"}`}
  >
                        <div className="w-full h-full rounded-full bg-[#f4f2ea] border border-[#bdcbb5]" />
                      </div>
                      <span
    className={`font-label-sm ${selectedShadeKey === "shwet" ? "text-[#48624b] font-bold" : "text-[#3e4a39]"}`}
  >
                        हाथीदांत श्वेत
                      </span>
                    </button>
                  </div>
                </div>

                {
    /* Dynamic Color Note Box */
  }
                <div className="p-4 rounded-xl bg-[#e1fbdc]/60 border border-[#bdcbb5]/40 transition-all">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#006c00] text-[22px] mt-0.5">
                      spa
                    </span>
                    <div>
                      <h4 className="font-label-lg font-bold text-[#0c200d]">
                        {activeShade.title}
                      </h4>
                      <p className="font-body-sm text-[#3e4a39] mt-1 leading-relaxed">
                        {activeShade.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {
    /* Dynamic Lookbook Visual Stage */
  }
              <div className="lg:col-span-5 lg:col-start-6">
                <div className="grid grid-cols-1 sm:grid-cols-9 gap-6 justify-items-center">
                  <div className="sm:col-span-7 sm:col-start-2">
                    <div className="relative rounded-2xl overflow-hidden shadow-lg bg-[#dcf5d6] aspect-[3/4] border border-[#bdcbb5]/30">
                      <img
    className={`w-full h-full object-cover transition-opacity duration-300 ${isFading ? "opacity-30" : "opacity-100"}`}
    alt={activeShade.garmentName}
    src={activeShade.img}
  />
                      <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-white/95 backdrop-blur-xs shadow-md border border-[#bdcbb5]/20">
                        <span className="font-label-sm text-[#006c00] uppercase font-bold tracking-wider block">
                          {activeShade.garmentTag}
                        </span>
                        <h3 className="font-headline-sm text-[#0c200d] font-semibold text-[17px] mt-0.5">
                          {activeShade.garmentName}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {
    /* Color Palette Origin Details */
  }
                  {/* <div className="sm:col-span-5 flex flex-col gap-3.5">
                    <div className="p-4 rounded-xl bg-[#e1fbdc]/60 border border-[#bdcbb5]/30">
                      <span className="font-label-sm text-[#48624b] uppercase font-semibold">
                        रंग स्रोत
                      </span>
                      <p className="font-body-md text-[#0c200d] font-bold mt-1">
                        {activeShade.source}
                      </p>
                      <p className="font-body-sm text-[#3e4a39] mt-0.5">
                        प्राकृतिक रूप से 48 घंटे तक तांबे के पात्र में उबाला गया।
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#e1fbdc]/60 border border-[#bdcbb5]/30">
                      <span className="font-label-sm text-[#48624b] uppercase font-semibold">
                        कपड़ा आधार
                      </span>
                      <p className="font-body-md text-[#0c200d] font-bold mt-1">
                        {activeShade.fabricBase}
                      </p>
                      <p className="font-body-sm text-[#3e4a39] mt-0.5">
                        हाथ से बुना, अत्यंत मुलायम और हवादार।
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#e1fbdc]/60 border border-[#bdcbb5]/30">
                      <span className="font-label-sm text-[#48624b] uppercase font-semibold">
                        विशेषता
                      </span>
                      <p className="font-body-md text-[#0c200d] font-bold mt-1">
                        त्वचा सुरक्षित व हाइपोएलर्जेनिक
                      </p>
                      <p className="font-body-sm text-[#3e4a39] mt-0.5">
                        संवेदनशील त्वचा के लिए पूर्णतः हितकारी।
                      </p>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {
    /* Artisan Craftsmanship Highlight (हमारी कारीगरी) */
  }
       <section className="w-full max-sm:px-2 sm:px-4 py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          
    {/* Section Headline 
  }
          <div className="max-w-3xl mb-12 lg:mb-16">
            <div className="flex items-center gap-2 text-[#006c00] font-label-md mb-2">
              <span className="material-symbols-outlined text-[18px]">history_edu</span>
              <span>हस्तकला और समर्पण</span>
            </div>
            <h2 className="font-headline-xl text-[#0c200d] font-semibold tracking-tight text-[28px] sm:text-[36px]">
              हमारी कारीगरी: एक ताने-बाने की तपस्या
            </h2>
            <p className="font-body-xl text-[#3e4a39] mt-3 leading-relaxed">
              मशीनों की तेज गति के विपरीत, हम हाथों की धीमी और एकाग्र कला में विश्वास रखते हैं।
              प्रत्येक वान्या परिधान के पीछे कई पीढ़ियों से चली आ रही बुनाई की थाप है।
            </p>
          </div>

          {
    /* 3 Pillar Grid 
  
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            
    /* Pillar 1 
  
            <div className="bg-[#e1fbdc]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs border border-[#bdcbb5]/30">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-[#c8e1c3]">
                  <img
    className="w-full h-full object-cover"
    alt="परंपरागत बुनकर परिवार"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfKdrBPvicMFE5lugKmPFNfU0ymQb5cMJNJwKwVKKhG7uOVEJF7AeGaYlyuh65Gc_oIZK86GovFboltywF3dUfjMCWi0ufUbWHYFYDD69ty5PaIAByEbo7Q-8GeIxqLWjQNhRk74tWyBOtZfnLOjE_qYGZQq79KjaiQS9CaA9x9ruT9yuSgb-3WW6graP-p9kAsbGhW6uRCwbKie1eNRs-M5knOH8FyHRdRg9IGG4ar2NMivgTs-Si"
  />
                  <div className="absolute top-3 left-3 bg-[#213521]/85 text-[#dff8d9] px-2.5 py-1 rounded-md">
                    <span className="font-label-sm text-xs">प्रथम चरण: करघा बुनाई</span>
                  </div>
                </div>
                <h3 className="font-headline-md text-[#0c200d] font-semibold text-[22px]">
                  परंपरागत बुनकर परिवार
                </h3>
                <p className="font-body-md text-[#3e4a39] mt-2.5 leading-relaxed">
                  हम मध्य प्रदेश, बंगाल और उत्तर प्रदेश के 180 से अधिक पारंपरिक बुनकर परिवारों के साथ
                  सीधे काम करते हैं, जिससे उनकी पैतृक कला सुरक्षित और सम्मानित रहे।
                </p>
              </div>
              <div className="pt-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-[#006c00] text-[20px]">groups</span>
                <span className="font-label-md text-[#006c00] font-bold">180+ बुनकर शिल्पी</span>
              </div>
            </div>

            {
    /* Pillar 2 
  }
            <div className="bg-[#e1fbdc]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs border border-[#bdcbb5]/30">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-[#c8e1c3]">
                  <img
    className="w-full h-full object-cover"
    alt="प्राकृतिक वनस्पतियों का रस"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMRa8kpI749GzookuB8F2_LmYRiECr7rNKy0Roiia9P_Wkq_Z45ZsnzVtUpPwogNGPFXFOmIveucbtqSYEDDmBs1J099F-xgN_-G6sjmoHIxoJJl9DUkjxUm9NLx2woHPckF4JYdZumoSTQwoGsTH-80MBLDTmqcaC2bqBc7mYY3E7cyWwuouLE3fGcpaYFKd_DgNb-JInIWp8Nxw9x9Cjintbz6GYg9U-1tI-7wGMbY6EwJj7-p83"
  />
                  <div className="absolute top-3 left-3 bg-[#213521]/85 text-[#dff8d9] px-2.5 py-1 rounded-md">
                    <span className="font-label-sm text-xs">द्वितीय चरण: प्राकृतिक रंगाई</span>
                  </div>
                </div>
                <h3 className="font-headline-md text-[#0c200d] font-semibold text-[22px]">
                  प्राकृतिक वनस्पतियों का रस
                </h3>
                <p className="font-body-md text-[#3e4a39] mt-2.5 leading-relaxed">
                  नील, मंजिष्ठा, हरड़, गेंदे के फूल और अनार के छिलके। हमारी रंगाई प्रक्रिया में कोई
                  रासायनिक विषैला तत्व नहीं होता, जो पृथ्वी और पहनने वाले दोनों को शांत रखता है।
                </p>
              </div>
              <div className="pt-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-[#006c00] text-[20px]">
                  water_drop
                </span>
                <span className="font-label-md text-[#006c00] font-bold">शून्य रासायनिक अपशिष्ट</span>
              </div>
            </div>

            {
    /* Pillar 3 
  }
            <div className="bg-[#e1fbdc]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs border border-[#bdcbb5]/30">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-[#c8e1c3]">
                  <img
    className="w-full h-full object-cover"
    alt="सटीक हाथ की सिलाई व काज"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHcLuwKgdKSiPRhqs1nxiu0Q3N5p6oULjd51pfpsdh_GkKYs51O0x0wte4mBmovu9rer-37Oq8H4OB2U_yjMLRV2JswYmXdna11nyRSG2eWEthcqg0S7lpF-cp3HoEia4kERgolQ6QlUSkak1HKGqSbdkV1eFIhcXnyK4Vq7aNleZTb5jHNIKeMsd3dR77M0T6XDt0L0pMvo6jK7XjfNi1u_kVZSXwxZK-FdT9q9AFj4tISArnsMLE"
  />
                  <div className="absolute top-3 left-3 bg-[#213521]/85 text-[#dff8d9] px-2.5 py-1 rounded-md">
                    <span className="font-label-sm text-xs">तृतीय चरण: हाथ की सिलाई</span>
                  </div>
                </div>
                <h3 className="font-headline-md text-[#0c200d] font-semibold text-[22px]">
                  सटीक हाथ की सिलाई व काज
                </h3>
                <p className="font-body-md text-[#3e4a39] mt-2.5 leading-relaxed">
                  प्रत्येक हेम, बटन होल और लटकन को हाथ से टांका जाता है। एक वस्त्र को पूरा करने में
                  औसतन 14 से 28 दिन का धैर्यपूर्ण समय लगता है।
                </p>
              </div>
              <div className="pt-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-[#006c00] text-[20px]">
                  schedule
                </span>
                <span className="font-label-md text-[#006c00] font-bold">21 दिन प्रति परिधान</span>
              </div>
            </div>
          </div> */}

          {
    /* Poetic Callout Banner */
  }
          <div className=" p-6 sm:p-8 rounded-2xl bg-[#dcf5d6] flex flex-col md:flex-row items-center justify-between gap-6 border border-[#bdcbb5]/40 shadow-xs">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#006c00] text-white flex items-center justify-center shrink-0 shadow-xs">
                <span className="material-symbols-outlined text-[24px]">format_quote</span>
              </div>
              <p className="font-headline-sm text-[#0c200d] italic text-base sm:text-lg">
                "वस्त्र केवल तन का आवरण नहीं, बल्कि बुनकर की आत्मा का विस्तार और प्रकृति का आशीर्वाद है।"
              </p>
            </div>
            <div className="shrink-0">
              <span className="font-label-md text-[#006c00] font-bold uppercase tracking-wider">
                — वान्या शिल्पकला प्रतिज्ञा
              </span>
            </div>
          </div>
        </div>
      </section>

      {
    /* Client Appreciation / हमारे संरक्षकों के अनुभव */
  }
      {/* <section className="w-full max-sm:px-2 sm:px-4 py-16 lg:py-24 bg-[#ebffe5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="font-label-md text-[#006c00] uppercase tracking-widest font-semibold">
              प्रशंसा व स्नेह
            </span>
            <h2 className="font-headline-xl text-[#0c200d] font-semibold tracking-tight mt-2 text-[28px] sm:text-[36px]">
              हमारे संरक्षकों के अनुभव
            </h2>
            <p className="font-body-md text-[#3e4a39] mt-2">
              कला प्रेमियों और सुरुचिपूर्ण संरक्षकों के हृदय से निकले सच्चे उद्गार।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
           
            <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/30 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3.5">
                <div className="flex text-[#006c00]">
                  {[...Array(5)].map((_, i) => <span
    key={i}
    className="material-symbols-outlined text-[20px]"
    style={{ fontVariationSettings: "'FILL' 1" }}
  >
                      star
                    </span>)}
                </div>
                <p className="font-body-lg text-[#0c200d] leading-relaxed italic text-[15px]">
                  "वान्या का चंदेरी कुर्ता पहनकर जो शालीनता महसूस होती है, वह किसी बड़े अंतरराष्ट्रीय
                  ब्रांड में नहीं मिली। कपड़े का स्पर्श इतना कोमल है मानो त्वचा का ही हिस्सा हो।"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-[#bdcbb5]/30">
                <div className="w-10 h-10 rounded-full bg-[#dcf5d6] flex items-center justify-center font-bold text-[#006c00]">
                  अ
                </div>
                <div>
                  <p className="font-label-lg text-[#0c200d] font-semibold leading-tight">
                    अनुराधा शर्मा
                  </p>
                  <p className="font-label-sm text-[#6e7b68]">सांस्कृतिक सलाहकार, नई दिल्ली</p>
                </div>
              </div>
            </div>

            
            <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/30 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3.5">
                <div className="flex text-[#006c00]">
                  {[...Array(5)].map((_, i) => <span
    key={i}
    className="material-symbols-outlined text-[20px]"
    style={{ fontVariationSettings: "'FILL' 1" }}
  >
                      star
                    </span>)}
                </div>
                <p className="font-body-lg text-[#0c200d] leading-relaxed italic text-[15px]">
                  "मेरी बेटी के विवाह के लिए इन्होंने जो कस्टमाइज्ड खादी सिल्क साड़ी तैयार की, उसकी हर
                  किसी ने भूरि-भूरि प्रशंसा की। प्राकृतिक रंगों की चमक समय के साथ और खिलती है।"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-[#bdcbb5]/30">
                <div className="w-10 h-10 rounded-full bg-[#dcf5d6] flex items-center justify-center font-bold text-[#006c00]">
                  म
                </div>
                <div>
                  <p className="font-label-lg text-[#0c200d] font-semibold leading-tight">मीनाक्षी पन्त</p>
                  <p className="font-label-sm text-[#6e7b68]">वास्तुविद, जयपुर</p>
                </div>
              </div>
            </div>

            
            <div className="p-6 sm:p-8 rounded-2xl bg-white shadow-xs border border-[#bdcbb5]/30 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3.5">
                <div className="flex text-[#006c00]">
                  {[...Array(5)].map((_, i) => <span
    key={i}
    className="material-symbols-outlined text-[20px]"
    style={{ fontVariationSettings: "'FILL' 1" }}
  >
                      star
                    </span>)}
                </div>
                <p className="font-body-lg text-[#0c200d] leading-relaxed italic text-[15px]">
                  "दैनिक परिधानों में ऐसी फिटिंग और सादगी दुर्लभ है। लिनन कुर्तों का कट आधुनिक है किंतु
                  बुनाई विशुद्ध भारतीय है। मुझे इनका शोरूम अनुभव बहुत शांत लगा।"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-[#bdcbb5]/30">
                <div className="w-10 h-10 rounded-full bg-[#dcf5d6] flex items-center justify-center font-bold text-[#006c00]">
                  र
                </div>
                <div>
                  <p className="font-label-lg text-[#0c200d] font-semibold leading-tight">राजेश वर्धन</p>
                  <p className="font-label-sm text-[#6e7b68]">कला संग्राहक, मुंबई</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {
    /* Showroom Visit Invitation & Interactive Map Card */
  }
      <section className="w-full sm:px-4 pt-0 py-16 lg:py-24 bg-white" id="showroom-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {
    /* Showroom Information Column */
  }
            <div className=" lg:col-start-4 lg:col-span-6 bg-[#e1fbdc]/40 rounded-2xl p-6 sm:p-10 lg:p-12 flex flex-col justify-between shadow-xs border border-[#bdcbb5]/30">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#b8f0c2]/60 text-[#006c00] w-fit mb-4">
                  <span className="material-symbols-outlined text-[16px]">storefront</span>
                  <span className="font-label-sm font-semibold">व्यक्तिगत दर्शन</span>
                </div>

                <h2 className="font-headline-xl text-[#0c200d] font-semibold tracking-tight text-[26px] sm:text-[34px]">
                  मुस्तफाई कलेक्शन में आपका स्वागत है
                </h2>

                <p className="font-body-md text-[#3e4a39] mt-3 leading-relaxed">
                  कपड़ों को छूकर महसूस करने, धागों की बनावट को समझने और अपनी माप के अनुसार परामर्श लेने
                  के लिए हमारे शांतिपूर्ण स्टूडियो में पधारें। यहां चाय की चुस्कियों के साथ वस्त्रों का
                  चयन होता है।
                </p>

                {
    /* Timings and Details */
  }
                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#006c00] text-[22px] mt-0.5">
                      location_on
                    </span>
                    <div>
                      <h4 className="font-label-lg font-bold text-[#0c200d]">स्थान पता</h4>
                      <p className="font-body-sm text-[#3e4a39]">
                       मुस्तफाई कलेक्शन, वार्ड नंबर 10, मस्जिद पारा गंडई, के.सी.जी. छत्तीसगढ़ - 491888
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#006c00] text-[22px] mt-0.5">
                      nest_clock_farsight_analog
                    </span>
                    <div>
                      <h4 className="font-label-lg font-bold text-[#0c200d]">अपॉइंटमेंट समय</h4>
                      <p className="font-body-sm text-[#3e4a39]">
                        9:00 से सायं 8:30 तक
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#006c00] text-[22px] mt-0.5">
                      dresser
                    </span>
                    <div>
                      <h4 className="font-label-lg font-bold text-[#0c200d]">कस्टम फिटिंग ट्रायल</h4>
                      <p className="font-body-sm text-[#3e4a39]">
                        इन-हाउस मास्टर दर्जी द्वारा निशुल्क आकार परामर्श।
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {
    /* Inquiry & Visit CTAs */
  }
              <div className="pt-8 flex flex-wrap items-center gap-4">
                <a
    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#006c00] text-white font-label-lg shadow-sm hover:bg-[#008800] transition-all"
    href="https://wa.me/919876543210?text=नमस्ते,%20वान्या%20स्टूडियो%20विज़िट%20के%20बारे%20में%20जानकारी%20चाहिए।"
    rel="noopener noreferrer"
    target="_blank"
  >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  <span>व्हाट्सएप पर जानकारी लें</span>
                </a>

                {/* <button
    onClick={onOpenBookingModal}
    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#dcf5d6] text-[#006c00] font-label-lg font-semibold shadow-xs hover:bg-[#d0e9cb] transition-all"
  >
                  <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                  <span>तारीख आरक्षित करें</span>
                </button> */}
              </div>
            </div>

            {
    /* Location Map Representation */
  }
            {/* <div className="lg:col-span-6 flex flex-col gap-4">
              <div
    className="w-full h-full min-h-[380px] rounded-2xl overflow-hidden shadow-sm bg-cover bg-center relative border border-[#bdcbb5]/40"
    style={{
      backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAcwWWkpNzsTzbHqRSxdA2PupKS3fIqAlvMAUbygXIfwLDDuCzh5Q1He23Hz25JPYfCB-wt1HKGJ5LaqL6G8xrFesTPDmHanJIREg1pDSotHrl_usSndmbsWdtiVqhBak4P5UYbRy_rAVxUiN73Bbfy_88gZgYwtqA-S-TQOv3tVVRgv4074t_L01tnjgN0GVbfMUwGeNmn1xF-DAGTu_AzOk_K_D8DJeBM45iBsMiUMtCY7rllo7o9')"
    }}
  >
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md shadow-md flex items-center justify-between border border-[#bdcbb5]/30">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#006c00]/10 flex items-center justify-center text-[#006c00]">
                      <span className="material-symbols-outlined text-[22px]">directions</span>
                    </div>
                    <div>
                      <p className="font-label-lg font-bold text-[#0c200d]">
                        सिविल लाइंस मेट्रो स्टेशन
                      </p>
                      <p className="font-body-sm text-[#6e7b68]">गेट नं 2 से मात्र 5 मिनट की पैदल दूरी</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-md bg-[#dcf5d6] text-[#006c00] font-label-sm font-bold">
                    निशुल्क वैले पार्किंग
                  </span>
                </div>
              </div>
            </div> */}
          </div>
          
  <div className="max-w-7xl mx-auto px-4 py-12">
      <ShopLocationMap
        shopName="Mustafai Collection"
        tagline="Girls and ladies cloths seller"
        address="ward no. 10 masjid para gandai, chhattisgarh K.C.G 491888"
        phone="+919691522234"
        whatsapp="9691522234"
        timings="9:00 AM - 8:30 PM (Tuesday to Sunday)"
        mapQuery="masjid para gandai, chhattisgarh 491888"
      />
    </div>
        </div>
      </section>
    </div>;
};
