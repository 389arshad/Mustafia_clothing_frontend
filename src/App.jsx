import React, { useState } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router-dom';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { MobileBottomNav } from './components/MobileBottomNav.jsx';
import { AppointmentModal } from './components/AppointmentModal.jsx';
import { GarmentModal } from './components/GarmentModal.jsx';

const SCREEN_PATHS = {
  home: '/',
  collection: '/collection',
  about: '/about',
};

// Layout route: rendered by the router at "/", pages are injected through <Outlet />
export default function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Derive the active tab from the URL (Header & MobileBottomNav still use this name)
  const currentScreen = pathname.startsWith('/garment/')
    ? 'detail'
    : pathname.startsWith('/collection')
    ? 'collection'
    : pathname.startsWith('/about')
    ? 'about'
    : 'home';

  const navigateTo = (screen) => navigate(SCREEN_PATHS[screen] ?? '/');

  // Modals state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingGarmentTitle, setBookingGarmentTitle] = useState(undefined);

  const [inspectGarment, setInspectGarment] = useState(null);
  const [isGarmentModalOpen, setIsGarmentModalOpen] = useState(false);

  const handleOpenBookingModal = (garmentTitle) => {
    setBookingGarmentTitle(garmentTitle);
    setIsBookingOpen(true);
  };

  const handleOpenGarmentModal = (garment) => {
    setInspectGarment(garment);
    setIsGarmentModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#ebffe5] text-[#0c200d] flex flex-col font-sans selection:bg-[#b8f0c2] selection:text-[#00210c]">
      <Header
        currentScreen={currentScreen}
        setCurrentScreen={navigateTo}
        openBookingModal={() => handleOpenBookingModal()}
      />

      <main className="flex-1 w-full pt-16 lg:pt-20 pb-16 lg:pb-0">
        <Outlet
          context={{
            openBookingModal: handleOpenBookingModal,
            openGarmentModal: handleOpenGarmentModal,
          }}
        />
      </main>

      <Footer onSelectCategory={() => navigate('/collection')} />

      <MobileBottomNav
        currentScreen={currentScreen}
        setCurrentScreen={navigateTo}
        openBookingModal={() => handleOpenBookingModal()}
      />

      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedGarmentTitle={bookingGarmentTitle}
      />

      <GarmentModal
        garment={inspectGarment}
        isOpen={isGarmentModalOpen}
        onClose={() => setIsGarmentModalOpen(false)}
        onViewFullDetail={(garment) => navigate(`/garment/${garment.id}`)}
      />

      {/* Scrolls to top on page change, restores position on back/forward */}
      <ScrollRestoration />
    </div>
  );
}
