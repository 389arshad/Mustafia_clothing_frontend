import React, { useState, useEffect } from 'react';
import { GARMENTS } from './data/garments.js';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { MobileBottomNav } from './components/MobileBottomNav.jsx';
import { AppointmentModal } from './components/AppointmentModal.jsx';
import { GarmentModal } from './components/GarmentModal.jsx';
import { HomeScreen } from './screens/HomeScreen.jsx';
import { CollectionScreen } from './screens/CollectionScreen.jsx';
import { AboutScreen } from './screens/AboutScreen.jsx';
import { GarmentDetailScreen } from './screens/GarmentDetailScreen.jsx';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedGarment, setSelectedGarment] = useState(GARMENTS[0]);
  
  // Modals state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingGarmentTitle, setBookingGarmentTitle] = useState(undefined);
  
  const [inspectGarment, setInspectGarment] = useState(null);
  const [isGarmentModalOpen, setIsGarmentModalOpen] = useState(false);

  // Sync with browser hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'collection') {
        setCurrentScreen('collection');
      } else if (hash === 'about') {
        setCurrentScreen('about');
      } else if (hash.startsWith('garment/')) {
        const id = hash.replace('garment/', '');
        const found = GARMENTS.find((g) => g.id === id);
        if (found) {
          setSelectedGarment(found);
          setCurrentScreen('detail');
        }
      } else {
        setCurrentScreen('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update hash when screen changes
  const navigateTo = (screen, garment) => {
    if (garment) {
      setSelectedGarment(garment);
    }
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (screen === 'detail' && garment) {
      window.location.hash = `garment/${garment.id}`;
    } else {
      window.location.hash = screen;
    }
  };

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
      {/* Header with Navigation and Branding */}
      <Header
        currentScreen={currentScreen}
        setCurrentScreen={(screen) => navigateTo(screen)}
        openBookingModal={() => handleOpenBookingModal()}
      />

      {/* Main View Area */}
      <main className="flex-1 w-full pt-16 lg:pt-20 pb-16 lg:pb-0">
        {currentScreen === 'home' && (
          <HomeScreen
            onNavigateToCollection={() => navigateTo('collection')}
            onNavigateToAbout={() => navigateTo('about')}
            onViewGarmentDetail={(garment) => navigateTo('detail', garment)}
            onOpenBookingModal={() => handleOpenBookingModal()}
            onOpenGarmentModal={handleOpenGarmentModal}
          />
        )}

        {currentScreen === 'collection' && (
          <CollectionScreen
            onSelectGarment={(garment) => navigateTo('detail', garment)}
            onOpenBookingModal={() => handleOpenBookingModal()}
            onOpenGarmentModal={handleOpenGarmentModal}
          />
        )}

        {currentScreen === 'about' && (
          <AboutScreen onOpenBookingModal={() => handleOpenBookingModal()} />
        )}

        {currentScreen === 'detail' && (
          <GarmentDetailScreen
            garment={selectedGarment}
            onNavigateHome={() => navigateTo('home')}
            onNavigateCollection={() => navigateTo('collection')}
            onOpenBookingModal={(title) => handleOpenBookingModal(title)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          navigateTo('collection');
        }}
      />

      {/* Mobile Bottom Tab Navigation */}
      <MobileBottomNav
        currentScreen={currentScreen}
        setCurrentScreen={(screen) => navigateTo(screen)}
        openBookingModal={() => handleOpenBookingModal()}
      />

      {/* Global Interactive Showroom Booking Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedGarmentTitle={bookingGarmentTitle}
      />

      {/* Global Lookbook Garment Quick Modal */}
      <GarmentModal
        garment={inspectGarment}
        isOpen={isGarmentModalOpen}
        onClose={() => setIsGarmentModalOpen(false)}
        onViewFullDetail={(garment) => {
          navigateTo('detail', garment);
        }}
      />
    </div>
  );
}