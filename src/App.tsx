/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AcademicInterestsSection } from './components/AcademicInterestsSection';
import { CertificationSection } from './components/CertificationSection';
import { NotesAndActivitiesSection } from './components/NotesAndActivitiesSection';
import { FeaturedVideoSection } from './components/FeaturedVideoSection';
import { FooterSection } from './components/FooterSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <AcademicInterestsSection />
          <CertificationSection />
          <NotesAndActivitiesSection />
          <FeaturedVideoSection />
        </main>
        <FooterSection />
        <WhatsAppWidget />
        <OfflineIndicator />
      </div>
    </LanguageProvider>
  );
}
