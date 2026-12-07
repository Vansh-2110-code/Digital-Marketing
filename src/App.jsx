import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ChallengesSection from './components/ChallengesSection';
import ServicesSection from './components/ServicesSection';
import StrategySection from './components/StrategySection';
import GrowthCalculator from './components/GrowthCalculator';
import WhyChooseUs from './components/WhyChooseUs';
import GrowthProcess from './components/GrowthProcess';
import IndustriesSection from './components/IndustriesSection';
import FaqSection from './components/FaqSection';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';
import AuditModal from './components/AuditModal';
import AdminLeadsModal from './components/AdminLeadsModal';
import StickyBottomBar from './components/StickyBottomBar';
import WhatsAppWidget from './components/WhatsAppWidget';
import ThankYouPage from './components/ThankYouPage';

export default function App() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [isThankYouPage, setIsThankYouPage] = useState(false);
  const [modalTitle, setModalTitle] = useState('Free Marketing Audit');

  useEffect(() => {
    // Secret keyboard shortcut (Ctrl + Shift + L) for owner to view leads
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setAdminModalOpen(prev => !prev);
      }
    };

    // Check URL route for /admin or /thank-you
    const checkRoute = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;

      if (path === '/admin' || path === '/admin/' || hash === '#admin' || hash === '#/admin' || hash === '#admin-leads') {
        setAdminModalOpen(true);
      }

      if (path === '/thank-you' || path === '/thank-you/' || hash === '#thank-you' || hash === '#/thank-you') {
        setIsThankYouPage(true);
      } else {
        setIsThankYouPage(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', checkRoute);
    window.addEventListener('hashchange', checkRoute);
    checkRoute();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', checkRoute);
      window.removeEventListener('hashchange', checkRoute);
    };
  }, []);

  useEffect(() => {
    if (adminModalOpen && typeof window.clarity === 'function') {
      try {
        window.clarity('stop');
      } catch {
        // Ignore if Clarity has not initialized
      }
    }
  }, [adminModalOpen]);

  const handleOpenAuditModal = (title = 'Free Marketing Audit') => {
    setModalTitle(title);
    setAuditModalOpen(true);
  };

  const handleOpenCallModal = () => {
    setModalTitle('Book Free Strategy Call');
    setAuditModalOpen(true);
  };

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setIsThankYouPage(false);
    window.__gtag_lead_fired = false;
    window.scrollTo(0, 0);
  };

  // If user is on /thank-you route, render dedicated Thank You Page
  if (isThankYouPage) {
    return (
      <>
        <ThankYouPage onGoHome={handleGoHome} />
        <AdminLeadsModal
          isOpen={adminModalOpen}
          onClose={() => setAdminModalOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 font-sans selection:bg-red-600 selection:text-white pb-16 sm:pb-0">
      {/* Top Fixed Header */}
      <Navbar 
        onOpenAuditModal={handleOpenAuditModal} 
        onOpenCallModal={handleOpenCallModal}
      />

      {/* 1. Hero Section */}
      <HeroSection 
        onOpenAuditModal={handleOpenAuditModal} 
        onOpenCallModal={handleOpenCallModal} 
      />

      {/* 2. Challenges Section */}
      <ChallengesSection 
        onOpenCallModal={handleOpenCallModal} 
      />

      {/* 3. Services Section */}
      <ServicesSection 
        onOpenAuditModal={handleOpenAuditModal} 
      />

      {/* 4. Strategy Synergy Section (Google Ads vs SEO) */}
      <StrategySection 
        onOpenAuditModal={handleOpenAuditModal} 
      />

      {/* Interactive Growth & ROI Calculator */}
      <GrowthCalculator 
        onOpenAuditModal={handleOpenAuditModal} 
      />

      {/* 5. Why Choose Us Section */}
      <WhyChooseUs 
        onOpenCallModal={handleOpenCallModal} 
      />

      {/* 6. Growth Process Section */}
      <GrowthProcess 
        onOpenAuditModal={handleOpenAuditModal} 
      />

      {/* 7. Industries Section */}
      <IndustriesSection 
        onOpenAuditModal={handleOpenAuditModal} 
      />

      {/* 8. FAQ Section */}
      <FaqSection 
        onOpenCallModal={handleOpenCallModal} 
      />

      {/* 9. Final CTA Section */}
      <FinalCta 
        onOpenAuditModal={handleOpenAuditModal} 
        onOpenCallModal={handleOpenCallModal} 
      />

      {/* 10. Footer Section */}
      <Footer 
        onOpenAuditModal={handleOpenAuditModal} 
      />

      {/* Modals & Floating Widgets */}
      <AuditModal 
        isOpen={auditModalOpen} 
        onClose={() => setAuditModalOpen(false)} 
        title={modalTitle} 
      />

      {/* Protected Admin Leads Dashboard */}
      <AdminLeadsModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />

      {/* Sticky Bottom Floating Bar */}
      <StickyBottomBar 
        onOpenAuditModal={handleOpenAuditModal} 
        onOpenCallModal={handleOpenCallModal}
      />

      <WhatsAppWidget />
    </div>
  );
}
