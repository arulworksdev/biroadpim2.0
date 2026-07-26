import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AgendaSection } from './components/AgendaSection';
import { NewsSection } from './components/NewsSection';
import { GallerySection } from './components/GallerySection';
import { Footer } from './components/Footer';
import { PressRoomModal } from './components/PressRoomModal';
import { PpidModal } from './components/PpidModal';
import { RuangPersPage } from './pages/RuangPersPage';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { NewsItem } from './data/mockData';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'ruang-pers' | 'login' | 'admin'>('home');
  const [pressRoomOpen, setPressRoomOpen] = useState(false);
  const [ppidOpen, setPpidOpen] = useState(false);
  const [selectedNewsPressKit, setSelectedNewsPressKit] = useState<NewsItem | null>(null);

  const handleNavigate = (page: 'home' | 'ruang-pers' | 'login' | 'admin', sectionId?: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (page === 'home' && sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleOpenPressKit = (news: NewsItem) => {
    setSelectedNewsPressKit(news);
    setPressRoomOpen(true);
  };

  // Standalone Full-Screen Login Page
  if (currentPage === 'login') {
    return (
      <LoginPage
        onLoginSuccess={() => handleNavigate('admin')}
        onExitToPublic={() => handleNavigate('home')}
      />
    );
  }

  // Dedicated full-screen layout for Admin CMS Portal
  if (currentPage === 'admin') {
    return (
      <AdminDashboardPage
        onExitToPublic={() => handleNavigate('home')}
        onLogout={() => handleNavigate('login')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB] text-gray-900 font-sans selection:bg-adpim-primary selection:text-white">
      {/* Sticky Navigation Header */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenPressRoom={() => handleNavigate('ruang-pers')}
        onOpenPpid={() => setPpidOpen(true)}
      />

      {/* Main Page Content with Animated Page Switch */}
      <main className="flex-grow">
        <AnimatePresence mode="popLayout">
          {currentPage === 'home' ? (
            <motion.div
              key="home-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              {/* 1. Dynamic Hero Banner */}
              <HeroSection />

              {/* 2. Live Agenda Tracker */}
              <AgendaSection />

              {/* 3. Berita & Rilis Kebijakan */}
              <NewsSection onOpenPressKit={handleOpenPressKit} />

              {/* 4. Dokumentasi Aksi / Galeri Visual */}
              <GallerySection />
            </motion.div>
          ) : (
            <motion.div
              key="ruang-pers-page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              {/* Ruang Pers & Media Kit Standalone Page */}
              <RuangPersPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenPressRoom={() => handleNavigate('ruang-pers')}
        onOpenPpid={() => setPpidOpen(true)}
      />

      {/* Interactive Modals */}
      <PressRoomModal
        isOpen={pressRoomOpen}
        onClose={() => {
          setPressRoomOpen(false);
          setSelectedNewsPressKit(null);
        }}
        selectedNews={selectedNewsPressKit}
      />

      <PpidModal isOpen={ppidOpen} onClose={() => setPpidOpen(false)} />
    </div>
  );
};

export default App;
