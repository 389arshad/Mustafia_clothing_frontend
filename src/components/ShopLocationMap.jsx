import React, { useState } from 'react';

export const ShopLocationMap = ({
  shopName ,
  tagline,
  address,
  phone,
  whatsapp,
  timings,
  mapQuery,
}) => {
  const [copied, setCopied] = useState(false);
  const [mapType, setMapType] = useState('m'); // 'm' = Roadmap, 'k' = Satellite
//   const [customAddress, setCustomAddress] = useState(mapQuery);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const encodedQuery = encodeURIComponent(mapQuery);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=${mapType}&z=16&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(`${shopName}\n${address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full bg-[#f7fcf5] border border-[#bdcbb5]/40 rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm">
      {/* Header Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#bdcbb5]/40">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dcf5d6] text-[#006c00] text-xs font-semibold mb-2">
            <span className="material-symbols-outlined text-[16px]">pin_drop</span>
            <span>दुकान व शोरूम स्थान (Store Location)</span>
          </div>
          <h3 className="font-headline-md text-2xl sm:text-3xl text-[#0c200d] font-bold">
            {shopName}
          </h3>
          <p className="font-body-sm text-[#48624b] text-sm mt-0.5">
            {tagline}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#006c00] hover:bg-[#005400] text-white font-medium text-xs sm:text-sm shadow-xs transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">directions</span>
            <span>दिशा-निर्देश (Directions)</span>
          </a>

          <button
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#bdcbb5] hover:bg-[#ebffe5] text-[#0c200d] font-medium text-xs sm:text-sm shadow-xs transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? 'पता कॉपी हुआ!' : 'पता कॉपी करें'}</span>
          </button>
        </div>
      </div>

      {/* Grid: Live Map + Store Details Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-stretch">
        
        {/* Interactive Google Map Frame */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border-2 border-[#bdcbb5]/60 shadow-inner bg-[#eaf5e7]">
            {/* Live Responsive Map Iframe */}
            <iframe
              title="Shop Location Google Map"
              src={mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* View Toggle (Map vs Satellite) */}
            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl p-1 shadow-md border border-[#bdcbb5]/40 flex items-center gap-1">
              <button
                onClick={() => setMapType('m')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  mapType === 'm'
                    ? 'bg-[#006c00] text-white shadow-xs'
                    : 'text-[#3e4a39] hover:bg-[#e1fbdc]'
                }`}
              >
                नक्शा (Map)
              </button>
              <button
                onClick={() => setMapType('k')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  mapType === 'k'
                    ? 'bg-[#006c00] text-white shadow-xs'
                    : 'text-[#3e4a39] hover:bg-[#e1fbdc]'
                }`}
              >
                उपग्रह (Satellite)
              </button>
            </div>

            {/* Floating Live Indicator */}
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm border border-[#bdcbb5]/30 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#188038] animate-pulse" />
              <span className="text-[11px] font-semibold text-[#0c200d]">गूगल मैप्स लाइव नेविगेशन</span>
            </div>
          </div>

          {/* Quick Address Switcher */}
          {/* <div className="flex items-center justify-between text-xs text-[#48624b] px-1">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-[#006c00]">verified</span>
              <span>वास्तविक गूगल मैप्स द्वारा संचालित</span>
            </span>

            <button
              onClick={() => setIsEditingAddress(!isEditingAddress)}
              className="text-[#006c00] hover:underline font-semibold flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">edit_location_alt</span>
              <span>{isEditingAddress ? 'छिपाएं' : 'स्थान बदलें (Change Address)'}</span>
            </button>
          </div> */}

          {/* Location Input Box */}
          {/* {isEditingAddress && (
            <div className="p-3 bg-white rounded-xl border border-[#006c00]/30 shadow-xs flex gap-2">
              <input
                type="text"
                value={customAddress}
                onChange={(e) => setCustomAddress(e.target.value)}
                placeholder="अपनी दुकान का पता या शहर लिखें..."
                className="flex-1 text-xs sm:text-sm px-3 py-1.5 border border-[#bdcbb5] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#006c00]"
              />
              <button
                onClick={() => setIsEditingAddress(false)}
                className="px-3 py-1.5 bg-[#006c00] text-white text-xs font-semibold rounded-lg hover:bg-[#005400]"
              >
                लागू करें
              </button>
            </div>
          )} */}
        </div>

        {/* Store Information Details Card */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-[#bdcbb5]/40 shadow-xs flex flex-col justify-between gap-6">
          <div className="space-y-4">
            {/* Status Pill */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e1fbdc] text-[#004b12] text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-[#006c00]" />
                आज खुला है (Store Open)
              </span>
              <span className="text-[11px] text-[#6e7b68] font-medium">मुफ्त प्रवेश</span>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 pt-2">
              <div className="w-9 h-9 rounded-xl bg-[#e1fbdc] text-[#006c00] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">location_on</span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#48624b] uppercase tracking-wider">
                  दुकान का पूरा पता
                </h4>
                <p className="text-sm font-semibold text-[#0c200d] mt-0.5 leading-snug">
                  {address}
                </p>
              </div>
            </div>

            {/* Timings */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#e1fbdc] text-[#006c00] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">schedule</span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#48624b] uppercase tracking-wider">
                  खुलने का समय
                </h4>
                <p className="text-sm font-medium text-[#0c200d] mt-0.5 leading-snug">
                  {timings}
                </p>
              </div>
            </div>

            {/* Metro & Landmark */}
            {/* <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#e1fbdc] text-[#006c00] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">subway</span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#48624b] uppercase tracking-wider">
                  निकटतम मेट्रो व लैंडमार्क
                </h4>
                <p className="text-xs sm:text-sm font-medium text-[#0c200d] mt-0.5 leading-snug">
                  {nearestMetro}
                </p>
              </div>
            </div> */}

            {/* Parking */}
            {/* <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#e1fbdc] text-[#006c00] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">local_parking</span>
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#48624b] uppercase tracking-wider">
                  पार्किंग सुविधा
                </h4>
                <p className="text-xs sm:text-sm font-medium text-[#0c200d] mt-0.5 leading-snug">
                  {parkingInfo}
                </p>
              </div>
            </div> */}
          </div>

          {/* Call, WhatsApp & Navigation Buttons */}
          <div className="pt-4 border-t border-[#bdcbb5]/40 flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                className="py-2.5 px-3 rounded-xl bg-[#e1fbdc] hover:bg-[#b8f0c2] text-[#006c00] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                <span>कॉल करें</span>
              </a>

              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`नमस्ते, मुझे ${shopName} पर विज़िट करना है और लोकेशन चाहिए।`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-[#25d366] hover:bg-[#20ba59] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>व्हाट्सएप</span>
              </a>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#006c00] hover:bg-[#005400] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">explore</span>
              <span>गूगल मैप्स में नेविगेट करें (Open in Maps)</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};