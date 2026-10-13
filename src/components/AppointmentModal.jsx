import { useState } from "react";
export const AppointmentModal = ({
  isOpen,
  onClose,
  selectedGarmentTitle
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("\u0926\u094B\u092A\u0939\u0930 12:00 - 02:00");
  const [interest, setInterest] = useState("\u0935\u093F\u0935\u093E\u0939 \u0935 \u0909\u0924\u094D\u0938\u0935 \u092A\u0930\u093F\u0927\u093E\u0928");
  const [submitted, setSubmitted] = useState(false);
  if (!isOpen) return null;
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setDate("");
    onClose();
  };
  return <div className="fixed inset-0 z-50 bg-[#213521]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#ffffff] max-w-lg w-full rounded-2xl p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <button
    onClick={handleResetAndClose}
    className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#dcf5d6] flex items-center justify-center text-[#3e4a39] hover:text-[#0c200d] transition-colors"
  >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* {!submitted ?  */}
        <div>
            <div className="flex items-center gap-2 text-[#006c00] mb-2">
              {/* <span className="material-symbols-outlined text-[18px]">calendar_month</span> */}
              <span className="font-label-sm text-[#006c00] font-semibold uppercase">
                आज ही विजिट जरे
              </span>
            </div>
            <h3 className="font-headline-lg text-[#0c200d] font-semibold text-[22px] sm:text-[26px]">
              {/* शोरूम विजिट बुक करें */}
              हमारा पता
            </h3>
            <p className="font-body-sm text-[#3e4a39] mt-1 mb-6 leading-relaxed">
             मुस्तफाई कलेक्शन, वार्ड नंबर 10, मस्जिद पारा गंडई, के.सी.जी. छत्तीसगढ़ - 491888
            </p>

            {selectedGarmentTitle && <div className="mb-4 p-3 rounded-lg bg-[#e1fbdc] flex items-center justify-between">
                <span className="font-body-sm text-[#0c200d] font-medium">चयनित परिधान:</span>
                <span className="font-label-sm bg-[#ffffff] text-[#006c00] px-2.5 py-1 rounded font-semibold">
                  {selectedGarmentTitle}
                </span>
              </div>}

            {/* <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-label-sm text-[#0c200d] mb-1 font-medium">
                  आपका शुभ नाम *
                </label>
                <input
    type="text"
    required
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="जैसे: श्रीमती अनुपमा कपूर"
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/60 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-[#ffffff] transition-all"
  />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-label-sm text-[#0c200d] mb-1 font-medium">
                    दूरभाष (Phone) *
                  </label>
                  <input
    type="tel"
    required
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    placeholder="+91 98765 43210"
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/60 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-[#ffffff] transition-all"
  />
                </div>
                <div>
                  <label className="block font-label-sm text-[#0c200d] mb-1 font-medium">
                    इच्छित दिनांक *
                  </label>
                  <input
    type="date"
    required
    value={date}
    onChange={(e) => setDate(e.target.value)}
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/60 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-[#ffffff] transition-all"
  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-label-sm text-[#0c200d] mb-1 font-medium">
                    समय अंतराल
                  </label>
                  <select
    value={slot}
    onChange={(e) => setSlot(e.target.value)}
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/60 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-[#ffffff] transition-all"
  >
                    <option value="प्रातः 11:00 - दोपहर 12:30">प्रातः 11:00 - 12:30</option>
                    <option value="दोपहर 12:00 - 02:00">दोपहर 12:00 - 02:00</option>
                    <option value="दोपहर 02:30 - 04:30">दोपहर 02:30 - 04:30</option>
                    <option value="शाम 05:00 - 07:00">शाम 05:00 - 07:00</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-[#0c200d] mb-1 font-medium">
                    विशेष रुचि
                  </label>
                  <select
    value={interest}
    onChange={(e) => setInterest(e.target.value)}
    className="w-full px-4 py-2.5 rounded-lg bg-[#e1fbdc]/60 text-[#0c200d] font-body-sm border border-[#bdcbb5]/40 focus:outline-none focus:ring-2 focus:ring-[#006c00]/30 focus:bg-[#ffffff] transition-all"
  >
                    <option value="विवाह व उत्सव परिधान">विवाह व उत्सव परिधान</option>
                    <option value="दैनिक खादी व लिनन">दैनिक खादी व लिनन</option>
                    <option value="राजसी चंदेरी साड़ियां">राजसी चंदेरी साड़ियां</option>
                    <option value="कस्टम फिटिंग व व्यक्तिगत डिजाइनिंग">
                      कस्टम फिटिंग परामर्श
                    </option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
    type="button"
    onClick={handleResetAndClose}
    className="px-5 py-2.5 rounded-lg bg-[#dcf5d6] text-[#0c200d] font-label-md hover:bg-[#d0e9cb] transition-colors"
  >
                  रद्द करें
                </button>
                <button
    type="submit"
    className="px-6 py-2.5 rounded-lg bg-[#006c00] text-white font-label-md font-semibold shadow-sm hover:bg-[#008800] transition-all flex items-center gap-2"
  >
                  <span>अनुरोध भेजें</span>
                  <span className="material-symbols-outlined text-[16px]">east</span>
                </button>
              </div>
            </form> */}
           </div> {/*: <div className="py-6 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#b8f0c2] text-[#006c00] flex items-center justify-center mb-4 shadow-inner">
              <span className="material-symbols-outlined text-[36px]">task_alt</span>
            </div>
            <h4 className="font-headline-md text-[#0c200d] font-bold text-[22px]">
              अपॉइंटमेंट अनुरोध प्राप्त हुआ!
            </h4>
            <p className="font-body-md text-[#3e4a39] mt-2 max-w-sm leading-relaxed">
              धन्यवाद <span className="font-semibold text-[#006c00]">{name}</span> जी। हमारे वरिष्ठ वस्त्र
              सलाहकार <span className="font-semibold">{date}</span> ({slot}) के लिए आपके दूरभाष{" "}
              <span className="font-semibold">{phone}</span> पर पुष्टि संदेश प्रेषित करेंगे।
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full">
              <a
    href={`https://wa.me/919876543210?text=${encodeURIComponent(
      `\u0928\u092E\u0938\u094D\u0924\u0947 \u0935\u093E\u0928\u094D\u092F\u093E, \u092E\u0948\u0902\u0928\u0947 ${name} \u0915\u0947 \u0928\u093E\u092E \u0938\u0947 ${date} (${slot}) \u0915\u094B \u0936\u094B\u0930\u0942\u092E \u0935\u093F\u091C\u093F\u091F \u092C\u0941\u0915 \u0915\u0940 \u0939\u0948\u0964`
    )}`}
    target="_blank"
    rel="noopener noreferrer"
    className="flex-1 py-2.5 px-4 bg-[#006c00] text-white rounded-lg font-medium flex items-center justify-center gap-2 text-sm shadow-sm"
  >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>व्हाट्सएप पर पुष्टि देखें</span>
              </a>
              <button
    onClick={handleResetAndClose}
    className="py-2.5 px-4 bg-[#dcf5d6] text-[#0c200d] rounded-lg font-medium text-sm hover:bg-[#d0e9cb]"
  >
                पूर्ण करें
              </button>
            </div>  */}
          {/* </div> */}
      </div>
    </div>;
};
