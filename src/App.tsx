/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AboutSection} from './components/AboutSection';
import {ContactReservationSection} from './components/ContactReservationSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {LocationHoursSection} from './components/LocationHoursSection';
import {MenuSection} from './components/MenuSection';
import {Navbar} from './components/Navbar';
import {SignatureDishesSection} from './components/SignatureDishesSection';
import {TestimonialsSection} from './components/TestimonialsSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6ED] text-[#13261C]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SignatureDishesSection />
        <MenuSection />
        <GallerySection />
        <TestimonialsSection />
        <LocationHoursSection />
        <ContactReservationSection />
      </main>
      <Footer />
    </div>
  );
}
