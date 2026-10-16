export const Footer = ({ onSelectCategory, onOpenExportModal }) => {
  return <footer className="w-full bg-[#e1fbdc] border-t border-[#bdcbb5]/40 mt-16 lg:mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {
    /* Brand Col */
  }
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <span className="font-headline-md text-[24px] text-[#006c00] font-bold">मुस्तफाई</span>
              <span className="font-label-lg text-[11px] tracking-widest uppercase text-[#48624b]">
                मुस्तफाई कलेक्शन
              </span>
            </div>
            <p className="font-body-sm text-[#3e4a39] leading-relaxed">
             भारतीय परंपरा और आधुनिक अंदाज़ का खूबसूरत संगम। मुस्तफाई कलेक्शन में पाएं आकर्षक डिज़ाइन, बेहतरीन कपड़े और हर खास मौके के लिए शानदार परिधान।
            </p>
          </div>

          {
    /* Categories Col */
  }
          <div className="flex flex-col gap-4">
            <h4 className="font-label-lg text-[#0c200d] font-semibold">हथकरघा संग्रह</h4>
            <ul className="flex flex-col gap-2.5">
              {/* <li>
                <button
    onClick={() => onSelectCategory?.("linen")}
    className="font-body-sm text-[#3e4a39] hover:text-[#006c00] transition-colors text-left"
  >
                  खादी व लिनन
                </button>
              </li>
              <li>
                <button
    onClick={() => onSelectCategory?.("chanderi")}
    className="font-body-sm text-[#3e4a39] hover:text-[#006c00] transition-colors text-left"
  >
                  सिल्क उत्सव संग्रह
                </button>
              </li> */}
              <li>
                <button
    onClick={() => onSelectCategory?.("cotton")}
    className="font-body-sm text-[#3e4a39] hover:text-[#006c00] transition-colors text-left"
  >
                  कॉटन परिधान
                </button>
              </li>
              <li>
                <button
    onClick={() => onSelectCategory?.("banarasi")}
    className="font-body-sm text-[#3e4a39] hover:text-[#006c00] transition-colors text-left"
  >
                  चंदेरी व बनारसी बुनाई
                </button>
              </li>
            </ul>
          </div>

          {
    /* Showroom Timings Col */
  }
          <div className="flex flex-col gap-4">
            <h4 className="font-label-lg text-[#0c200d] font-semibold">शोरूम व समय</h4>
            <p className="font-body-sm text-[#3e4a39] leading-relaxed">
              मुस्तफाई कलेक्शन, वार्ड नंबर 10, मस्जिद पारा गंडई, के.सी.जी. छत्तीसगढ़ - 491888
            </p>
            <div className="flex flex-col gap-1 mt-1">
              <span className="font-label-sm text-[#48624b] uppercase font-semibold">दर्शन समय</span>
              <span className="font-body-sm text-[#3e4a39]">
                9:00 से सायं 8:30 तक
              </span>
              {/* <span className="font-body-sm text-[#48624b] italic">(सोमवार विश्राम)</span> */}
            </div>
          </div>

          {
    /* Contact Col */
  }
          <div className="flex flex-col gap-4">
            <h4 className="font-label-lg text-[#0c200d] font-semibold">सम्पर्क एवं परामर्श</h4>
            <p className="font-body-sm text-[#3e4a39] leading-relaxed">
              व्यक्तिगत प्रदर्शन या वस्त्र परामर्श हेतु हमारे वस्त्र क्यूरेटर से संपर्क करें।
            </p>
            <div className="pt-2">
              <a
    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#dcf5d6] text-[#006c00] font-label-md font-semibold hover:bg-[#b8f0c2] transition-colors shadow-xs"
    href="https://wa.me/919691522234?text=नमस्ते,%20वान्या%20वस्त्रालय%20के%20संग्रह%20के%20विषय%20में%20जानकारी%20चाहिए।"
    rel="noopener noreferrer"
    target="_blank"
  >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>व्हाट्सएप पूछताछ</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 mb-[30px] lg:mb-0 pt-8 border-t border-[#bdcbb5]/40 flex flex-col items-center justify-between gap-4">
          <p className="font-body-sm text-[#3e4a39] text-center md:text-left">
            © 2026 मुस्तफाई (मुस्तफाई कलेक्शन). सर्वाधिकार सुरक्षित। केवल कलात्मक वस्त्र प्रदर्शनी। 
          </p>
          <div>
            <p>Design & Developed by <a  href="https://www.arshadkhan.dev"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-green-700 underline underline-offset-4 decoration-green-700/50 hover:text-green-900 hover:decoration-green-900 transition-colors duration-200">Arshad khan</a></p>
          </div>
          {/* <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {onOpenExportModal && <button
    onClick={onOpenExportModal}
    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#006c00] text-white text-xs font-semibold hover:bg-[#005400] transition-colors shadow-xs"
  >
                <span className="material-symbols-outlined text-[16px]">folder_zip</span>
                <span>प्रोजेक्ट डाउनलोड (.ZIP)</span>
              </button>}
            <span className="font-body-sm text-[#48624b]">शुद्ध हथकरघा</span>
            <span className="text-[#bdcbb5]">·</span>
            <span className="font-body-sm text-[#48624b]">प्राकृतिक रंग</span>
            <span className="text-[#bdcbb5]">·</span>
            <span className="font-body-sm text-[#48624b]">कारीगर शिल्पकला</span>
          </div> */}
        </div>
      </div>
    </footer>;
};
