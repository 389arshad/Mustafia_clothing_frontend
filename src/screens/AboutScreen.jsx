import { useState } from "react";
import {
  Shirt,
  Flower2,
  Scissors,
  Palette,
  Tags,
  ShoppingBag,
} from "lucide-react";
export const AboutScreen = ({ onOpenBookingModal }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    slot: "afternoon",
    interest: "bridal",
    note: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activePaletteIndex, setActivePaletteIndex] = useState(null);
  const naturalPalette = [
    {
      name: "रेडीमेड कपड़े",
      desc: "पहनने के लिए तैयार",
      hex: "#1b4332",
      textColor: "#ffffff",
      icon: <Shirt size={30} strokeWidth={1.8} />,
      originStory:
        "\u0928\u0940\u0932\u0917\u093F\u0930\u093F \u0914\u0930 \u0938\u0924\u092A\u0941\u0921\u093C\u093E \u0915\u0947 \u0935\u0928\u094B\u0902 \u0938\u0947 \u0938\u0902\u0915\u0932\u093F\u0924 \u0924\u093E\u091C\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0915\u093E\u0922\u093C\u093E\u0964",
    },
    {
      name: "सूती कपड़े",
      desc: "रोजमर्रा की जरूरतों के लिए",
      hex: "#d8f3dc",
      textColor: "#1b4332",
      icon: <Flower2 size={30} strokeWidth={1.8} />,
      originStory:
        "\u0926\u0947\u0936\u0940 \u0915\u092A\u093E\u0938 \u0915\u093E \u0905\u092A\u0930\u093F\u0937\u094D\u0915\u0943\u0924 \u0930\u0942\u092A, \u091C\u093F\u0938\u0947 \u0915\u0947\u0935\u0932 \u0927\u0942\u092A \u0914\u0930 \u0913\u0938 \u0938\u0947 \u0927\u094B\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964",
    },
    {
      name: "कपड़े के पीस",
      desc: "अपनी पसंद के अनुसार सिलवाएँ",
      hex: "#e9d8a6",
      textColor: "#553c00",
      icon: <Scissors size={30} strokeWidth={1.8} />,
      originStory:
        "\u0936\u0941\u092D \u0939\u0932\u094D\u0926\u0940 \u0914\u0930 \u092E\u0902\u0926\u093F\u0930 \u0915\u0947 \u0917\u0947\u0902\u0926\u0947 \u0915\u0947 \u092B\u0942\u0932\u094B\u0902 \u0938\u0947 \u0928\u093F\u0915\u0932\u093E \u0938\u094D\u0928\u093F\u0917\u094D\u0927 \u092A\u094D\u0930\u093E\u0915\u0943\u0924\u093F\u0915 \u092A\u0940\u0924 \u0930\u0902\u0917\u0964",
    },
    {
      name: "अलग-अलग डिज़ाइन और रंग",
      desc: "अपनी पसंद का चुनाव",
      hex: "#606c38",
      textColor: "#ffffff",
      icon: <Palette size={30} strokeWidth={1.8} />,
      originStory:
        "\u0906\u0902\u0935\u0932\u093E \u0914\u0930 \u0939\u0930\u0921\u093C \u0915\u0947 \u091F\u0948\u0928\u093F\u0928 \u0938\u0947 \u0938\u093F\u0926\u094D\u0927 \u0917\u0939\u0930\u093E \u092A\u094D\u0930\u093E\u0915\u0943\u0924\u093F\u0915 \u0938\u0947\u091C-\u0915\u093E\u0908 \u091F\u094B\u0928\u0964",
    },
    {
      name: "उचित कीमतें",
      desc: "बजट के अनुसार खरीदारी",
      hex: "#bc6c25",
      textColor: "#ffffff",
      icon: <Tags size={30} strokeWidth={1.8} />,
      originStory:
        "\u092C\u092C\u0942\u0932 \u0915\u0940 \u091B\u093E\u0932 \u0914\u0930 \u0915\u0924\u094D\u0925\u0947 \u0915\u0947 \u0938\u0924\u094D\u0924 \u0938\u0947 \u0930\u0902\u0917\u093E \u0917\u092F\u093E \u092A\u0943\u0925\u094D\u0935\u0940 \u091C\u0948\u0938\u093E \u0938\u094D\u0928\u093F\u0917\u094D\u0927 \u092D\u0942\u0930\u093E \u0930\u0902\u0917\u0964",
    },
    {
      name: "व्यक्तिगत खरीदारी",
      desc: "हर ग्राहक का अपना चुनाव",
      hex: "#283618",
      textColor: "#ffffff",
      icon: <ShoppingBag size={30} strokeWidth={1.8} />,
      originStory:
        "\u092A\u094D\u0930\u093E\u0915\u0943\u0924\u093F\u0915 \u0907\u0902\u0921\u093F\u0917\u094B \u0914\u0930 \u0932\u094B\u0939\u0947 \u0915\u0940 \u092D\u0938\u094D\u092E \u0915\u0947 \u0938\u0902\u092F\u094B\u091C\u0928 \u0938\u0947 \u0909\u0924\u094D\u092A\u0928\u094D\u0928 \u0930\u0939\u0938\u094D\u092F\u092E\u092F\u0940 \u0917\u0939\u0930\u093E \u0935\u0928 \u0930\u0902\u0917\u0964",
    },
  ];
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };
  return (
    <div className="flex flex-col w-full bg-[#ebffe5]">
      {/* Editorial Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#e1fbdc]/40 py-12 lg:py-20 border-b border-[#bdcbb5]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#b8f0c2] text-[#00210c] font-label-md font-semibold text-xs sm:text-sm">
              <span className="material-symbols-outlined text-base text-[#006c00]">
                eco
              </span>
              <span>आपकी पसंद, हमारा संग्रह</span>
            </div>

            <h1 className="font-display-hero text-[#0c200d] tracking-tight leading-tight text-[28px] sm:text-[40px] lg:text-[48px] font-bold">
              मुस्तफाई कलेक्शन: लड़कियों और महिलाओं के कपड़ों का भरोसेमंद ठिकाना
            </h1>

            <p className="font-body-xl text-[#3e4a39] max-w-2xl leading-relaxed text-[16px] sm:text-[18px]">
              मुस्तफाई कलेक्शन में पाएं लड़कियों और महिलाओं के लिए खूबसूरत
              रेडीमेड कपड़े और अपनी पसंद के अनुसार सिलवाने के लिए कपड़े के पीस।
              हमारा प्रयास है कि आपको अच्छी गुणवत्ता के कपड़े उचित और किफायती
              कीमतों पर मिलें।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#appointment-section"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#006c00] text-white font-label-lg font-semibold shadow-sm hover:bg-[#008800] active:scale-[0.98] transition-all"
              >
                <span>हमारे बारे में जानें</span>
                <span className="material-symbols-outlined ml-2 text-lg">
                  calendar_today
                </span>
              </a>

              <a
                href="#philosophy"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white text-[#376945] font-label-lg font-semibold shadow-xs hover:bg-[#dcf5d6] transition-colors border border-[#bdcbb5]/40"
              >
                <span> हमारे कपड़े देखें </span>
                <span className="material-symbols-outlined ml-1.5 text-lg">
                  arrow_downward
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-lg bg-white border border-[#bdcbb5]/30">
              <img
                alt="mustafai collection shop image"
                className="w-full h-full object-cover"
                src="./mustafai_shop_image.png"
              />
            </div>

            {/* <div className="absolute -bottom-5 -left-5 bg-white p-5 rounded-xl shadow-lg max-w-xs hidden sm:flex flex-col gap-1 border border-[#bdcbb5]/40">
              <span className="font-label-sm text-[#376945] uppercase tracking-wider font-semibold">
                पारंपरिक विरासत
              </span>
              <span className="font-headline-sm text-[#006c00] font-bold text-[18px]">
                100% शुद्ध हस्तशिल्प
              </span>
              <p className="font-body-sm text-[#3e4a39] mt-0.5 text-xs">
                मध्य भारत और वाराणसी के पुश्तैनी बुनकर घरानों से सीधा जुड़ाव।
              </p>
            </div> */}
          </div>
        </div>
      </section>

      {/* Editorial Quote & Narrative */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-20 text-center">
        <span className="font-label-sm text-[#376945] tracking-widest uppercase block mb-3 font-semibold">
          हमारी सोच
        </span>
        <blockquote className="font-headline-lg text-[#0c200d] leading-snug text-[22px] sm:text-[30px] font-medium max-w-3xl mx-auto">
          “हमारा उद्देश्य है कि हर ग्राहक को उसकी पसंद, जरूरत और बजट के अनुसार
          कपड़े मिलें, ताकि वह अपनी पसंद का पहनावा चुन सके।”
        </blockquote>
        <div className="w-16 h-1 bg-[#006c00] mx-auto mt-6 rounded-full" />
      </section>

      {/* Our Philosophy (हमारा दृष्टिकोण: तीन मूलभूत सिद्धांत) */}
      <section
        className="w-full bg-white py-16 sm:py-20 border-y border-[#bdcbb5]/30"
        id="philosophy"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-label-md text-[#376945] uppercase tracking-widest block mb-1 font-semibold">
                मूल स्तंभ
              </span>
              <h2 className="font-headline-xl text-[#0c200d] font-bold text-[26px] sm:text-[34px]">
                हमारा दृष्टिकोण: तीन मूलभूत सिद्धांत
              </h2>
            </div>
            <p className="font-body-md text-[#3e4a39] max-w-md">
              हम प्रत्येक चरण में पर्यावरणीय शुद्धता और सामाजिक उत्तरदायित्व को
              प्राथमिकता देते हैं।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Pillar 1 */}
            <div className="flex flex-col bg-[#e1fbdc]/40 p-6 sm:p-8 rounded-2xl shadow-xs hover:shadow-md transition-shadow gap-5 border border-[#bdcbb5]/30">
              <div className="w-14 h-14 rounded-full bg-[#b8f0c2] flex items-center justify-center text-[#1e502f]">
                <span className="material-symbols-outlined text-3xl">
                  filter_vintage
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline-sm text-[#0c200d] font-bold text-[20px]">
                  अच्छी गुणवत्ता का चयन
                </h3>
                <span className="font-label-sm text-[#376945] tracking-wide font-semibold">
                  कपड़ों का सोच-समझकर चुनाव
                </span>
              </div>
              <p className="font-body-md text-[#3e4a39] leading-relaxed text-[15px]">
                हम अपने ग्राहकों के लिए उपलब्ध विकल्पों में से अच्छी गुणवत्ता
                वाले कपड़े चुनने का प्रयास करते हैं, ताकि आपको अपनी जरूरत के
                अनुसार कपड़े मिल सकें।
              </p>
              <div className="mt-auto pt-4 flex items-center gap-2 text-[#006c00] font-label-md font-semibold">
                <span className="material-symbols-outlined text-lg">
                  verified
                </span>
                <span>100% नैचुरल टेक्सटाइल</span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col bg-[#e1fbdc]/40 p-6 sm:p-8 rounded-2xl shadow-xs hover:shadow-md transition-shadow gap-5 border border-[#bdcbb5]/30">
              <div className="w-14 h-14 rounded-full bg-[#b8f0c2] flex items-center justify-center text-[#1e502f]">
                <span className="material-symbols-outlined text-3xl">
                  handshake
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline-sm text-[#0c200d] font-bold text-[20px]">
                  लड़कियों और महिलाओं के लिए संग्रह
                </h3>
                <span className="font-label-sm text-[#376945] tracking-wide font-semibold">
                  रेडीमेड कपड़े और फैब्रिक पीस
                </span>
              </div>
              <p className="font-body-md text-[#3e4a39] leading-relaxed text-[15px]">
                हमारे यहाँ लड़कियों और महिलाओं के लिए रेडीमेड कपड़ों के साथ सूती
                कपड़े और अपनी पसंद के अनुसार सिलवाने के लिए कपड़े के पीस भी
                उपलब्ध हैं।
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col bg-[#e1fbdc]/40 p-6 sm:p-8 rounded-2xl shadow-xs hover:shadow-md transition-shadow gap-5 border border-[#bdcbb5]/30">
              <div className="w-14 h-14 rounded-full bg-[#b8f0c2] flex items-center justify-center text-[#1e502f]">
                <span className="material-symbols-outlined text-3xl">spa</span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline-sm text-[#0c200d] font-bold text-[20px]">
                  उचित कीमत और ग्राहक संतुष्टि
                </h3>
                <span className="font-label-sm text-[#376945] tracking-wide font-semibold">
                  आपकी जरूरत हमारी प्राथमिकता
                </span>
              </div>
              <p className="font-body-md text-[#3e4a39] leading-relaxed text-[15px]">
                हमारा प्रयास है कि ग्राहकों को उनकी पसंद और बजट के अनुसार कपड़ों
                के अच्छे विकल्प उचित कीमतों पर मिलें और उन्हें खरीदारी का अच्छा
                अनुभव प्राप्त हो।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Atelier Journey (निर्माण यात्रा: विचार से परिधान तक) */}
      <section className="w-full py-16 sm:py-24 bg-[#ebffe5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-12">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-2">
            <span className="font-label-md text-[#376945] uppercase tracking-widest font-semibold">
              कपड़ों के चयन की प्रक्रिया
            </span>
            <h2 className="font-headline-xl text-[#0c200d] font-bold text-[26px] sm:text-[34px]">
              अच्छे चयन से आपकी पसंद तक
            </h2>
            <p className="font-body-md text-[#3e4a39]">
              हम अलग-अलग विक्रेताओं से कपड़े खरीदते हैं और उपलब्ध विकल्पों में
              से अपनी दुकान के लिए उपयुक्त उत्पाद चुनने का प्रयास करते हैं। इसके
              बाद इन कपड़ों को अपने ग्राहकों तक उचित कीमतों पर पहुँचाते हैं।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Step 1 */}
            <div className="flex flex-col bg-white p-5 sm:p-6 rounded-2xl shadow-xs border border-[#bdcbb5]/30 gap-4">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#dcf5d6]">
                <img
                  alt="कपड़ों का चयन"
                  className="w-full h-full object-cover"
                  src="./aboutSection_step_4-1.png"
                />
                <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#006c00] text-white font-headline-sm flex items-center justify-center font-bold text-sm shadow-xs">
                  1
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-headline-sm text-[#0c200d] font-bold text-[18px]">
                  कपड़ों का चयन
                </h4>
                <span className="font-label-sm text-[#376945] font-semibold">
                  आपकी जरूरत को ध्यान में रखकर
                </span>
              </div>
              <p className="font-body-sm text-[#3e4a39] leading-relaxed">
                हम अपनी दुकान के लिए उपलब्ध रेडीमेड कपड़ों और कपड़े के पीस में
                से उपयोगिता, गुणवत्ता और कीमत को ध्यान में रखते हुए चुनाव करते
                हैं।
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col bg-white p-5 sm:p-6 rounded-2xl shadow-xs border border-[#bdcbb5]/30 gap-4">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#dcf5d6]">
                <img
                  alt="उत्पादों की जाँच"
                  className="w-full h-full object-cover"
                  src="./aboutSection_step_4-2.png"
                />
                <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#006c00] text-white font-headline-sm flex items-center justify-center font-bold text-sm shadow-xs">
                  2
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-headline-sm text-[#0c200d] font-bold text-[18px]">
                  उत्पादों की जाँच
                </h4>
                <span className="font-label-sm text-[#376945] font-semibold">
                  खरीदारी से पहले ध्यानपूर्वक चयन
                </span>
              </div>
              <p className="font-body-sm text-[#3e4a39] leading-relaxed">
                हम कपड़े खरीदते समय उनकी दिखाई देने वाली गुणवत्ता, बनावट और
                उपलब्ध जानकारी पर ध्यान देते हैं, ताकि ग्राहकों को बेहतर विकल्प
                उपलब्ध कराने का प्रयास कर सकें।
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col bg-white p-5 sm:p-6 rounded-2xl shadow-xs border border-[#bdcbb5]/30 gap-4">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#dcf5d6]">
                <img
                  alt="आपके लिए उपलब्धता"
                  className="w-full h-full object-cover"
                  src="./aboutSection_step_4-3.png"
                />
                <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#006c00] text-white font-headline-sm flex items-center justify-center font-bold text-sm shadow-xs">
                  3
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-headline-sm text-[#0c200d] font-bold text-[18px]">
                  आपके लिए उपलब्धता
                </h4>
                <span className="font-label-sm text-[#376945] font-semibold">
                  पसंद के कपड़े, उचित कीमत पर
                </span>
              </div>
              <p className="font-body-sm text-[#3e4a39] leading-relaxed">
                चयनित कपड़ों को हम अपनी दुकान पर उपलब्ध कराते हैं, जहाँ आप अपनी
                जरूरत और पसंद के अनुसार रेडीमेड कपड़े या सिलवाने के लिए कपड़े के
                पीस खरीद सकते हैं।
              </p>
            </div>

            {/* Step 4 */}
            {/* <div className="flex flex-col bg-white p-5 sm:p-6 rounded-2xl shadow-xs border border-[#bdcbb5]/30 gap-4">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#dcf5d6]">
                <img
    alt="सूक्ष्म दर्जी शिल्प"
    className="w-full h-full object-cover"
    src="https://lh3.googleusercontent.com/aida-public/AB6AXuANQxQ7i9nlY3JLqVFjoJiJlz0D6KHA24Fm0ccKufFi8VeML2JjkOStpIC0aBO55AGspNPlL0QSspVMcHnpA6IUMKpZhMrjCVTjHkAZhi8fLVdu3vaLzEHDEuUZzyrmvfwSWinHkBWEZoe6taDK2pxdiWkkqvWOtDRkzlGs7ADxgQSBBFH5x7yz0l_NmBM5P-FnWjCTD9qaqIsktF3qM4NVRLakY0ecx9nIIBxap2qHLrQ9sAMM8KVR"
  />
                <span className="absolute top-3 left-3 w-8 h-8 rounded-full bg-[#006c00] text-white font-headline-sm flex items-center justify-center font-bold text-sm shadow-xs">
                  ४
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h4 className="font-headline-sm text-[#0c200d] font-bold text-[18px]">
                  सूक्ष्म दर्जी शिल्प
                </h4>
                <span className="font-label-sm text-[#376945] font-semibold">
                  कुटूर सिलाई और फिनिशिंग
                </span>
              </div>
              <p className="font-body-sm text-[#3e4a39] leading-relaxed">
                हाथ से काज बनाना, सीप के बटनों की जड़ाई और न्यूनतम कटाई द्वारा एक कालजयी, आधुनिक सिलुएट का
                निर्माण।
              </p>
            </div>*/}
          </div>
        </div>
      </section>

      {/* Founder & Master Weavers Note */}
      <section className="w-full m-auto bg-[#e1fbdc]/50 py-16 sm:py-20 border-t border-[#bdcbb5]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-label-md text-[#376945] uppercase tracking-widest font-semibold">
              हमारी दुकान और हमारी प्रतिबद्धता
            </span>
            <h2 className="font-headline-lg text-[#0c200d] font-bold text-[24px] sm:text-[32px] leading-snug">
              मुस्तफाई कलेक्शन — आपकी अपनी कपड़ों की दुकान
            </h2>
            <div className="flex flex-col gap-4 font-body-md text-[#3e4a39] leading-relaxed text-[15px] sm:text-[16px]">
              <p>
                मुस्तफाई कलेक्शन एक रिटेल कपड़ों की दुकान है, जहाँ हम ग्राहकों
                को उनकी पसंद के अनुसार रेडीमेड कपड़े और कपड़े के पीस उपलब्ध
                कराने का प्रयास करते हैं।
              </p>
              <p>
                हम कपड़े विभिन्न विक्रेताओं से खरीदकर सीधे अपने ग्राहकों को
                बेचते हैं। हमारा काम कपड़ों का निर्माण करना नहीं, बल्कि उपलब्ध
                विकल्पों में से उपयुक्त कपड़े चुनकर उन्हें ग्राहकों तक पहुँचाना
                है। हमारा विश्वास है कि अच्छी खरीदारी केवल कपड़े चुनने तक सीमित
                नहीं होती, बल्कि उसमें उचित कीमत, पसंद के विकल्प और ग्राहक के
                साथ अच्छा व्यवहार भी महत्वपूर्ण होते हैं।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Fabric & Palette Macro Showcase */}
      <section className="w-full bg-white py-16 sm:py-20 border-b border-[#bdcbb5]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label-md text-[#376945] uppercase tracking-widest block mb-1 font-semibold">
                आपकी पसंद के अनुसार
              </span>
              <h2 className="font-headline-lg text-[#0c200d] font-bold text-[24px] sm:text-[30px]">
                मुस्तफाई कलेक्शन में कपड़ों के विकल्प
              </h2>
            </div>
            <p className="font-body-sm text-[#3e4a39] max-w-sm">
              अपनी जरूरत, पसंद और बजट के अनुसार हमारे यहाँ उपलब्ध कपड़ों में से
              विकल्प चुनें।
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {naturalPalette.map((item, idx) => (
              <button
                key={idx}
                onClick={() =>
                  setActivePaletteIndex(activePaletteIndex === idx ? null : idx)
                }
                className={`p-4 rounded-2xl flex flex-col items-center text-center gap-3 transition-all cursor-pointer border ${activePaletteIndex === idx ? "bg-[#dcf5d6] ring-2 ring-[#006c00] scale-102 border-[#006c00]" : "bg-[#e1fbdc]/50 hover:bg-[#e1fbdc] border-[#bdcbb5]/30"}`}
              >
                <div
                  className="w-16 h-16 rounded-full shadow-inner flex items-center justify-center transition-transform hover:scale-105"
                  style={{ backgroundColor: item.hex, color: item.textColor }}
                >
                  <span className="material-symbols-outlined text-sm opacity-80">
                    {item.icon}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-lg text-[#0c200d] font-bold text-[14px]">
                    {item.name}
                  </span>
                  <span className="font-label-sm text-[#3e4a39] text-[11px] mt-0.5">
                    {item.desc}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Palette Story Accordion Card */}
          {activePaletteIndex !== null && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#dcf5d6] border border-[#bdcbb5]/40 flex items-center justify-between gap-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-3">
                <span
                  className="w-6 h-6 rounded-full shrink-0 shadow-xs"
                  style={{
                    backgroundColor: naturalPalette[activePaletteIndex].hex,
                  }}
                />
                <div>
                  <h4 className="font-label-md font-bold text-[#0c200d]">
                    {naturalPalette[activePaletteIndex].name} - स्रोत वृत्तांत
                  </h4>
                  <p className="font-body-sm text-[#3e4a39] mt-0.5">
                    {naturalPalette[activePaletteIndex].originStory}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActivePaletteIndex(null)}
                className="text-[#3e4a39] hover:text-[#0c200d] p-1"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Visit Our Atelier & Showroom Section with Form */}
      <section
        className="w-full py-16 pb-0 sm:py-24 bg-[#ebffe5]"
        id="appointment-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Showroom Details Column */}
          <div className="lg:col-start-4 lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <span className="font-label-md text-[#376945] uppercase tracking-widest font-semibold">
                व्यक्तिगत खरीदारी का अनुभव
              </span>
              <h2 className="font-headline-xl text-[#0c200d] font-bold text-[26px] sm:text-[34px]">
                मुस्तफाई कलेक्शन पर पधारें
              </h2>
              <p className="font-body-md text-[#3e4a39] leading-relaxed">
                मुस्तफाई कलेक्शन में आपका स्वागत है। हमारी दुकान पर आएँ और
                लड़कियों तथा महिलाओं के लिए उपलब्ध रेडीमेड कपड़ों और कपड़े के
                पीस के विकल्प देखें। अपनी पसंद, जरूरत और बजट के अनुसार कपड़े
                चुनें।
              </p>
            </div>

            <div className="flex flex-col gap-5 bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-[#bdcbb5]/40">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#006c00] text-2xl mt-1">
                  location_on
                </span>
                <div className="flex flex-col">
                  <span className="font-label-lg text-[#0c200d] font-bold">
                    दुकान का पता
                  </span>
                  <p className="font-body-md text-[#3e4a39] text-sm mt-0.5">
                    मुस्तफाई कलेक्शन, वार्ड नंबर 10, मस्जिद पारा, रायगढ़,
                    के.सी.जी., छत्तीसगढ़ – 491888
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#006c00] text-2xl mt-1">
                  schedule
                </span>
                <div className="flex flex-col">
                  <span className="font-label-lg text-[#0c200d] font-bold">
                    दुकान का समय:
                  </span>
                  <p className="font-body-md text-[#3e4a39] text-sm mt-0.5">
                    सुबह 9:00 बजे से रात 8:30 बजे तक
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#006c00] text-2xl mt-1">
                  support_agent
                </span>
                <div className="flex flex-col">
                  <span className="font-label-lg text-[#0c200d] font-bold">
                    संपर्क एवं खरीदारी:
                  </span>
                  <p className="font-body-md text-[#3e4a39] text-sm mt-0.5">
                    उत्पादों की उपलब्धता, कीमतों और अन्य जानकारी के लिए हमारी
                    दुकान पर संपर्क करें।
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#b8f0c2]/60 flex items-center gap-3 border border-[#bdcbb5]/30">
              <span className="material-symbols-outlined text-[#006c00] text-2xl">
                check_circle
              </span>
              <span className="font-body-sm text-[#1e502f] font-medium">
                प्रत्येक आगंतुक के लिए समर्पित वस्त्र विशेषज्ञ एवं शांतिपूर्ण
                वातावरण सुनिश्चित किया जाता है।
              </span>
            </div>
          </div>

          {/* Private Appointment Booking Form (Interactive Form with Inputs!) */}
          {/* <div className="lg:col-span-6 bg-white p-6 sm:p-10 rounded-2xl shadow-sm flex flex-col gap-6 border border-[#bdcbb5]/40">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline-md text-[#0c200d] font-bold text-[22px] sm:text-[24px]">
                निजी दर्शन हेतु समय आरक्षित करें
              </h3>
              <p className="font-body-sm text-[#3e4a39]">
                कृपया अपनी जानकारी साझा करें, हम 4 कार्य घंटों के भीतर पुष्टि करेंगे।
              </p>
            </div>

            {!formSubmitted ? <form onSubmit={handleFormSubmit} className="flex flex-col gap-4 sm:gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-sm text-[#0c200d] font-medium">पूरा नाम *</label>
                    <input
    type="text"
    required
    value={formData.name}
    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
    placeholder="जैसे: मीरा शर्मा"
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/50 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-white"
  />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-sm text-[#0c200d] font-medium">मोबाइल नंबर *</label>
                    <input
    type="tel"
    required
    value={formData.phone}
    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
    placeholder="+91 98765 43210"
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/50 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-white"
  />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-sm text-[#0c200d] font-medium">पसंदीदा तारीख *</label>
                    <input
    type="date"
    required
    value={formData.date}
    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/50 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-white"
  />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-sm text-[#0c200d] font-medium">सुविधाजनक समय *</label>
                    <select
    value={formData.slot}
    onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/50 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-white"
  >
                      <option value="morning">दोपहर 11:30 - 01:30</option>
                      <option value="afternoon">दोपहर 02:30 - 04:30</option>
                      <option value="evening">शाम 05:00 - 07:00</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-label-sm text-[#0c200d] font-medium">रुचि का विषय</label>
                  <select
    value={formData.interest}
    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/50 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-white"
  >
                    <option value="bridal">विशिष्ट उत्सव एवं ब्राइडल हथकरघा</option>
                    <option value="daily">दैनिक जीवन हेतु खादी व लिनन वस्त्र</option>
                    <option value="custom">कस्टमाइज्ड दर्जी शिल्प एवं नाप परामर्श</option>
                    <option value="curation">सामान्य कलात्मक अवलोकन</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-label-sm text-[#0c200d] font-medium">
                    अतिरिक्त टिप्पणी / कोई विशेष आग्रह
                  </label>
                  <textarea
    rows={3}
    value={formData.note}
    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
    placeholder="अपनी पसंद अथवा विशेष आवश्यकता का विवरण लिखें..."
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/50 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-white resize-none"
  />
                </div>

                <button
    type="submit"
    className="w-full py-3.5 px-6 rounded-lg bg-[#006c00] text-white font-label-lg font-semibold hover:bg-[#008800] transition-colors shadow-sm flex items-center justify-center gap-2 mt-2"
  >
                  <span>अपॉइंटमेंट बुक करें</span>
                  <span className="material-symbols-outlined text-xl">east</span>
                </button>
              </form> : <div className="p-6 rounded-2xl bg-[#dcf5d6] flex flex-col items-center text-center gap-3 border border-[#bdcbb5]/40">
                <span className="material-symbols-outlined text-4xl text-[#006c00]">task_alt</span>
                <span className="font-label-lg text-[#0c200d] font-bold text-lg">
                  धन्यवाद {formData.name}! आपका अनुरोध प्राप्त हुआ।
                </span>
                <span className="font-body-sm text-[#3e4a39]">
                  हम शीघ्र ही पुष्टि संदेश और समय सारिणी आपके फोन{" "}
                  <span className="font-semibold text-[#0c200d]">{formData.phone}</span> पर प्रेषित करेंगे।
                </span>
                <button
    onClick={() => {
      setFormSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        date: "",
        slot: "afternoon",
        interest: "bridal",
        note: ""
      });
    }}
    className="mt-2 px-5 py-2 rounded-lg bg-[#006c00] text-white font-label-md text-sm"
  >
                  नया अनुरोध दर्ज करें
                </button>
              </div>}
          </div>*/}
        </div>
      </section>
    </div>
  );
};
