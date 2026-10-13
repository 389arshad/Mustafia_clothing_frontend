export const MobileBottomNav = ({
  currentScreen,
  setCurrentScreen,
  openBookingModal
}) => {
  return <nav className="lg:hidden fixed bottom-0 left-0 w-full z-40 pb-safe bg-[#ebffe5]/95 backdrop-blur-xl border-t border-[#bdcbb5]/40 shadow-[0_-2px_12px_rgba(26,46,26,0.04)]">
      <div className="flex items-center justify-around h-16 px-4 max-w-lg mx-auto">
        {
    /* Home Tab */
  }
        <button
    onClick={() => setCurrentScreen("home")}
    className={`flex flex-col items-center justify-center min-w-[56px] h-12 transition-colors ${currentScreen === "home" ? "text-[#006c00] font-semibold" : "text-[#3e4a39] hover:text-[#006c00]"}`}
  >
          <span
    className="material-symbols-outlined text-[22px]"
    style={currentScreen === "home" ? { fontVariationSettings: "'FILL' 1" } : {}}
  >
            cottage
          </span>
          <span className="font-label-sm text-[11px] mt-0.5">होम</span>
        </button>

        {
    /* Collection Tab */
  }
        <button
    onClick={() => setCurrentScreen("collection")}
    className={`flex flex-col items-center justify-center min-w-[56px] h-12 transition-colors ${currentScreen === "collection" || currentScreen === "detail" ? "text-[#006c00] font-semibold" : "text-[#3e4a39] hover:text-[#006c00]"}`}
  >
          <span
    className="material-symbols-outlined text-[22px]"
    style={currentScreen === "collection" || currentScreen === "detail" ? { fontVariationSettings: "'FILL' 1" } : {}}
  >
            styler
          </span>
          <span className="font-label-sm text-[11px] mt-0.5">संग्रह</span>
        </button>

        {
    /* About Tab */
  }
        <button
    onClick={() => setCurrentScreen("about")}
    className={`flex flex-col items-center justify-center min-w-[56px] h-12 transition-colors ${currentScreen === "about" ? "text-[#006c00] font-semibold" : "text-[#3e4a39] hover:text-[#006c00]"}`}
  >
          <span
    className="material-symbols-outlined text-[22px]"
    style={currentScreen === "about" ? { fontVariationSettings: "'FILL' 1" } : {}}
  >
            auto_stories
          </span>
          <span className="font-label-sm text-[11px] mt-0.5">हमारे बारे में</span>
        </button>

        {
    /* Showroom Visit Tab */
  }
        <button
    onClick={openBookingModal}
    className="flex flex-col items-center justify-center min-w-[56px] h-12 text-[#3e4a39] hover:text-[#006c00] transition-colors"
  >
          <span className="material-symbols-outlined text-[22px]">storefront</span>
          <span className="font-label-sm text-[11px] mt-0.5">शोरूम</span>
        </button>
      </div>
    </nav>;
};
