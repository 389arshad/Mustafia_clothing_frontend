export const GarmentModal = ({
  garment,
  isOpen,
  onClose,
  onViewFullDetail
}) => {
  if (!isOpen || !garment) return null;
  const encodedText = encodeURIComponent(
    `\u0928\u092E\u0938\u094D\u0924\u0947 \u0935\u093E\u0928\u094D\u092F\u093E, \u092E\u0948\u0902 '${garment.name}' \u0915\u0947 \u0935\u093F\u0935\u0930\u0923 \u090F\u0935\u0902 \u0909\u092A\u0932\u092C\u094D\u0927 \u0930\u0902\u0917\u094B\u0902 \u0915\u0947 \u0935\u093F\u0937\u092F \u092E\u0947\u0902 \u091C\u093E\u0928\u0928\u093E \u091A\u093E\u0939\u0924\u093E/\u091A\u093E\u0939\u0924\u0940 \u0939\u0942\u0901\u0964`
  );
  return <div className="fixed inset-0 z-50 bg-[#213521]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#ffffff] max-w-xl w-full rounded-2xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto no-scrollbar animate-in fade-in zoom-in-95 duration-200">
        <button
    onClick={onClose}
    className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#dcf5d6] flex items-center justify-center text-[#3e4a39] hover:text-[#0c200d] transition-colors"
  >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        <div className="flex items-center gap-2 text-[#006c00] mb-2">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          <span className="font-label-sm text-[#006c00] font-semibold uppercase">
            वान्या शिल्पकला पत्र
          </span>
        </div>

        <h3 className="font-headline-lg mb-[8px] text-[#0c200d] font-semibold text-[22px] sm:text-[26px]">
          {garment.name}
        </h3>

       {/*} origin details of garment */}
        {/* <div className="my-4 p-4 rounded-xl bg-[#e1fbdc]/60 flex items-center justify-between border border-[#bdcbb5]/30">
          <span className="font-label-md text-[#48624b]">हथकरघा क्षेत्र:</span>
          <span className="font-label-md font-bold text-[#006c00]">{garment.origin}</span>
        </div> */}

        <p className="font-body-md text-[#3e4a39] leading-relaxed mb-4">
          {garment.detailedStory || garment.description}
        </p>

        {
    /* Color Palette previews */
  }
        <div className="mb-5 p-4 rounded-xl bg-[#dcf5d6]/50">
          <span className="font-label-md text-[#0c200d] font-semibold block mb-2">
            उपलब्ध रंग छाया (Natural Colorways):
          </span>
          <div className="flex items-center gap-3">
            {garment.colors.map((c) => <div key={c.id} className="flex flex-col items-center gap-1">
                <span
    className="w-7 h-7 rounded-full shadow-xs border border-white"
    style={{ backgroundColor: c.hex }}
    title={c.name}
  />
                <span className="text-[10px] text-[#3e4a39] font-medium">{c.name.split(" ")[0]}</span>
              </div>)}
          </div>
        </div>

        {
    /* Garment Care Instructions */
  }
        <div className="p-4 rounded-xl bg-[#ebffe5] mb-6">
          <h4 className="font-label-sm text-[#48624b] uppercase font-semibold mb-2">
            संरक्षण व रखरखाव निर्देश:
          </h4>
          <ul className="space-y-1.5 text-[#3e4a39] font-body-sm list-disc pl-5">
            {garment.careInstructions.map((instruction, idx) => <li key={idx}>{instruction}</li>)}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#bdcbb5]/40">
          <a
    href={`https://wa.me/919876543210?text=${encodedText}`}
    target="_blank"
    rel="noopener noreferrer"
    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#006c00] text-white font-label-md hover:bg-[#008800] transition-colors shadow-xs"
  >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>इस परिधान के बारे में पूछें</span>
          </a>

          <button
    onClick={() => {
      onClose();
      onViewFullDetail(garment);
    }}
    className="w-full sm:w-auto px-5 py-3 rounded-lg bg-[#dcf5d6] text-[#006c00] font-label-md font-semibold hover:bg-[#b8f0c2] transition-colors"
  >
            पूर्ण विवरण पृष्ठ देखें
          </button>
        </div>
      </div>
    </div>;
};
