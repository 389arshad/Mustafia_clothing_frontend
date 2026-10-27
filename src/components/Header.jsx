import { useState } from "react";
export const Header = ({
  currentScreen,
  setCurrentScreen,
  openBookingModal,
  openExportModal,
  onSearchClick
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#ffffff]/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.03)] border-b border-[#bdcbb5]/30">
        <div className="h-16 lg:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          {
    /* Brand Logo & Mobile Menu Trigger */
  }
          <div className="flex items-center gap-3">
            <button
    aria-label="मेनू खोलें"
    onClick={() => setMobileMenuOpen(true)}
    className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#0c200d] hover:bg-[#dcf5d6]/60 transition-colors"
  >
              <span className="material-symbols-outlined text-[24px]">menu</span>
            </button>

            <button
    onClick={() => setCurrentScreen("home")}
    className="flex flex-col text-left focus:outline-none"
  >
              <span className="font-headline-md text-[22px] lg:text-[26px] tracking-tight text-[#006c00] leading-none font-bold">
                मुस्तफाई
              </span>
              <span className="text-[12px] lg:text-[14px] tracking-widest uppercase text-[#48624b] mt-0.5">
                मुस्तफाई क्लोदिंग
              </span>
            </button>
          </div>

          {
    /* Desktop Nav Links */
  }
          <nav className="hidden lg:flex items-center gap-8">
            <button
    onClick={() => setCurrentScreen("home")}
    className={`transition-colors font-medium text-[15px] pb-1 ${currentScreen === "home" ? "text-[#006c00] border-b-2 border-[#006c00]" : "text-[#3e4a39] hover:text-[#006c00]"}`}
  >
              होम
            </button>
            <button
    onClick={() => setCurrentScreen("collection")}
    className={`transition-colors font-medium text-[15px] pb-1 ${currentScreen === "collection" || currentScreen === "detail" ? "text-[#006c00] border-b-2 border-[#006c00]" : "text-[#3e4a39] hover:text-[#006c00]"}`}
  >
              संग्रह
            </button>
            <button
    onClick={() => setCurrentScreen("about")}
    className={`transition-colors font-medium text-[15px] pb-1 ${currentScreen === "about" ? "text-[#006c00] border-b-2 border-[#006c00]" : "text-[#3e4a39] hover:text-[#006c00]"}`}
  >
              हमारे बारे में
            </button>
            <a
    href="#showroom-section"
    onClick={(e) => {
      if (currentScreen !== "home") {
        setCurrentScreen("home");
        setTimeout(() => {
          const el = document.getElementById("showroom-section");
          el?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }}
    className="text-[#3e4a39] hover:text-[#006c00] transition-colors font-medium text-[15px] pb-1"
  >
              स्टोर व संपर्क
            </a>
            <a
              href="#dupatta-section"
              onClick={() => {
                document.getElementById('dupatta-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[#3e4a39] hover:text-[#006c00] transition-colors font-medium text-[15px]"
            >
              दुपट्टा
            </a>

            <a
              href="#bra-section"
              onClick={() => {
                document.getElementById('bra-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[#3e4a39] hover:text-[#006c00] transition-colors font-medium text-[15px]"
            >
              ब्रा व पैंटीज़
            </a>
          </nav>

          {
    /* Action CTAs */
  }
          <div className="flex items-center gap-3">
            {
    /* Mobile Export ZIP Button */
  }
            {openExportModal && <button
    aria-label="प्रोजेक्ट डाउनलोड"
    onClick={openExportModal}
    className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#006c00] hover:bg-[#dcf5d6]/60 transition-colors"
    title="React प्रोजेक्ट डाउनलोड करें"
  >
                <span className="material-symbols-outlined text-[22px]">folder_zip</span>
              </button>}

            {
    /* Mobile Search Button */
  }
            {/* <button
    aria-label="खोजें"
    onClick={() => {
      setCurrentScreen("collection");
      onSearchClick?.();
    }}
    className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#0c200d] hover:bg-[#dcf5d6]/60 transition-colors"
  >
              <span className="material-symbols-outlined text-[22px]">search</span>
            </button> */}

            {
    /* Desktop Export ZIP Button */
  }
            {openExportModal && <button
    onClick={openExportModal}
    className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#ffffff] border border-[#006c00]/30 text-[#006c00] font-label-lg font-semibold hover:bg-[#e1fbdc] transition-colors shadow-xs"
    title="React प्रोजेक्ट सोर्स कोड ज़िप डाउनलोड करें"
  >
                <span className="material-symbols-outlined text-[18px]">folder_zip</span>
                <span className="text-xs lg:text-sm">प्रोजेक्ट फ़ाइल (.ZIP)</span>
              </button>}

            {
    /* Desktop Visit Button */
  }
            {/* <button
    onClick={openBookingModal}
    className="hidden sm:inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-lg bg-[#e1fbdc] text-[#006c00] font-label-lg font-medium hover:bg-[#b8f0c2] hover:text-[#00210c] transition-colors shadow-xs"
  >
              शोरूम विजिट बुक करें
            </button>

           
            <div className="w-8 h-8 rounded-full overflow-hidden border border-[#bdcbb5] bg-[#dcf5d6] flex items-center justify-center shrink-0">
              <img
    alt="Profile"
    className="w-full h-full object-cover"
    src="https://lh3.googleusercontent.com/aida/AEtjO1XNts6aq8oS10V9JSJ8lEwA_x9GkFRwEijgiLRW2mXO0D-dkU8YJ70RyzeW-dMxMS_YwOvJ_VxUs81FyXYNmtSUuxPWu0DMf_3PRD9iDFOvthpX9ZC6MHkxRlCt1toFrtyfjW86WkbsQi5mhO5MS_7nY79FUnkjJ2Y2C9r481QCT4N9rgPk8sU0cw5HkvuoaBhofk0p7We_Da__zILKkMOvCL5eC9VlbZPn5VTx5LZiDu0P3czyAxDGLQ"
    onError={(e) => {
      e.target.style.display = "none";
    }}
  />
              <span className="material-symbols-outlined text-[#006c00] text-[18px]">person</span>
            </div> */}
          </div>
        </div>
      </header>

      {
    /* Mobile Drawer Menu */
  }
      {mobileMenuOpen && <div className="fixed inset-0 z-50 bg-[#0c200d]/60 backdrop-blur-xs flex">
          <div className="w-4/5 max-w-sm bg-[#ffffff] h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-[#bdcbb5]/40">
              <div className="flex flex-col">
                <span className="font-headline-sm text-[#006c00] font-bold">मुस्तफाई वस्त्रालय</span>
                <span className="font-label-sm text-[#48624b] uppercase tracking-wider">मुस्तफाई कलेक्शन</span>
              </div>
              <button
    onClick={() => setMobileMenuOpen(false)}
    className="w-9 h-9 rounded-full bg-[#e1fbdc] flex items-center justify-center text-[#0c200d]"
  >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <nav className="flex flex-col gap-3 py-6">
              <button
    onClick={() => {
      setCurrentScreen("home");
      setMobileMenuOpen(false);
    }}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium transition-colors ${currentScreen === "home" ? "bg-[#dcf5d6] text-[#006c00]" : "text-[#0c200d] hover:bg-[#e1fbdc]"}`}
  >
                <span className="material-symbols-outlined text-[20px]">cottage</span>
                <span>होम (Home)</span>
              </button>
              <button
    onClick={() => {
      setCurrentScreen("collection");
      setMobileMenuOpen(false);
    }}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium transition-colors ${currentScreen === "collection" || currentScreen === "detail" ? "bg-[#dcf5d6] text-[#006c00]" : "text-[#0c200d] hover:bg-[#e1fbdc]"}`}
  >
                <span className="material-symbols-outlined text-[20px]">styler</span>
                <span>वस्त्र संग्रह (Collection)</span>
              </button>
              <a
                  onClick={() => {
                    //setCurrentScreen("collection");
                    document.getElementById('dupatta-section')?.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium transition-colors`}
                >
                <span className="material-symbols-outlined text-[20px]">styler</span>
                <span>दुपट्टा</span>
              </a>
               <a
                  onClick={() => {
                    // setCurrentScreen("collection");
                    document.getElementById('bra-section')?.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium transition-colors`}
                >
                <span className="material-symbols-outlined text-[20px]">styler</span>
                <span>ब्रा व पैंटीज़</span>
              </a>
              <button
    onClick={() => {
      setCurrentScreen("about");
      setMobileMenuOpen(false);
    }}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium transition-colors ${currentScreen === "about" ? "bg-[#dcf5d6] text-[#006c00]" : "text-[#0c200d] hover:bg-[#e1fbdc]"}`}
  >
                <span className="material-symbols-outlined text-[20px]">auto_stories</span>
                <span>हमारे बारे में (About Us)</span>
              </button>
              <button
    onClick={() => {
      openBookingModal();
      setMobileMenuOpen(false);
    }}
    className="flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium text-[#0c200d] hover:bg-[#e1fbdc] transition-colors"
  >
                <span className="material-symbols-outlined text-[20px]">storefront</span>
                <span>हमारा पता (Showroom Visit)</span>
              </button>

              {openExportModal && <button
    onClick={() => {
      openExportModal();
      setMobileMenuOpen(false);
    }}
    className="flex items-center gap-3 px-4 py-3 rounded-lg text-left font-medium text-[#006c00] bg-[#e1fbdc]/60 hover:bg-[#b8f0c2] transition-colors border border-[#006c00]/20"
  >
                  <span className="material-symbols-outlined text-[20px]">folder_zip</span>
                  <span>प्रोजेक्ट डाउनलोड (React ZIP)</span>
                </button>}
            </nav>

            <div className="mt-auto pt-4 border-t border-[#bdcbb5]/40 flex flex-col gap-3">
              {/* <button
    onClick={() => {
      openBookingModal();
      setMobileMenuOpen(false);
    }}
    className="w-full py-3 bg-[#006c00] text-white rounded-lg font-medium flex items-center justify-center gap-2 shadow-xs"
  >
                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                <span>अपॉइंटमेंट बुक करें</span>
              </button> */}
              <a
    href="https://wa.me/919691522234?text=नमस्ते,%20वान्या%20वस्त्रालय%20की%20जानकारी%20चाहिए।"
    target="_blank"
    rel="noopener noreferrer"
    className="w-full py-2.5 bg-[#006c00] text-white rounded-lg font-medium flex items-center justify-center gap-2 text-sm"
  >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>व्हाट्सएप पूछताछ</span>
              </a>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>}
    </>;
};
