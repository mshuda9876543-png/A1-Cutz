/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { OpeningHoursSection } from './components/OpeningHoursSection';
import { LocationSection } from './components/LocationSection';
import { ContactBooking } from './components/ContactBooking';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { CallBookingModal } from './components/CallBookingModal';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenBookingModal = (serviceName?: string) => {
    setSelectedService(serviceName);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setSelectedService(undefined);
  };

  return (
    <div className="min-h-screen bg-[#0d0e12] text-zinc-100 flex flex-col selection:bg-amber-500 selection:text-black">
      {/* Navigation Header */}
      <Header onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Main Page Content */}
      <main className="flex-grow">
        <Hero onOpenBookingModal={() => handleOpenBookingModal()} />
        <About onOpenBookingModal={() => handleOpenBookingModal()} />
        <Services onOpenBookingModal={(serviceName) => handleOpenBookingModal(serviceName)} />
        <Gallery />
        <WhyChooseUs />
        <OpeningHoursSection />
        <LocationSection />
        <ContactBooking onOpenBookingModal={() => handleOpenBookingModal()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile Call & Book Bar */}
      <StickyMobileBar onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* Call / Walk-in Booking Modal */}
      <CallBookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        selectedServiceName={selectedService}
      />
    </div>
  );
}
