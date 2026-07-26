import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Menu, X, ChevronDown, Building2, User, Users, Camera, Image, FileText, UserCheck, Calendar, Newspaper, Images } from 'lucide-react';
import { ProfilTab } from './ProfilModal';
import { LayananTab } from './LayananModal';

interface NavbarProps {
  currentPage: 'home' | 'ruang-pers' | 'login' | 'admin';
  onNavigate: (page: 'home' | 'ruang-pers' | 'login' | 'admin', sectionId?: string) => void;
  onOpenPressRoom: () => void;
  onOpenPpid: () => void;
  onOpenProfil: (tab: ProfilTab) => void;
  onOpenLayanan: (tab: LayananTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenPpid,
  onOpenProfil,
  onOpenLayanan,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dropdown states for Desktop
  const [profilDropdownOpen, setProfilDropdownOpen] = useState(false);
  const [layananDropdownOpen, setLayananDropdownOpen] = useState(false);

  // Accordion states for Mobile
  const [mobileProfilOpen, setMobileProfilOpen] = useState(false);
  const [mobileLayananOpen, setMobileLayananOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (section?: string, action?: () => void) => {
    setMobileMenuOpen(false);
    setLayananDropdownOpen(false);
    setProfilDropdownOpen(false);
    if (action) {
      action();
      return;
    }
    onNavigate('home', section);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav shadow-sm border-b border-gray-200/50 py-3'
          : 'bg-white/90 backdrop-blur-md py-3.5 border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('home', 'hero')}
          className="flex items-center gap-3 group text-left"
        >
          <div className="relative w-9 h-9 flex items-center justify-center overflow-hidden rounded-lg bg-gray-50 border border-gray-200/80 group-hover:border-adpim-primary transition-colors">
            <img
              src="/assets/logosulteng.png"
              alt="Logo Sulteng"
              className="w-7 h-7 object-contain group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-gray-900 flex items-center gap-1.5">
              ADPIM
              <span className="w-1.5 h-1.5 rounded-full bg-adpim-primary" />
            </span>
            <span className="text-[10px] tracking-widest text-gray-500 uppercase font-semibold -mt-1">
              SULAWESI TENGAH
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* Beranda */}
          <button
            onClick={() => handleLinkClick('hero')}
            className="text-sm font-medium text-gray-700 hover:text-adpim-primary transition-colors relative py-1 group"
          >
            Beranda
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-adpim-primary transition-all duration-300 group-hover:w-full" />
          </button>

          {/* Menu Profil (Dropdown) */}
          <div
            className="relative"
            onMouseEnter={() => setProfilDropdownOpen(true)}
            onMouseLeave={() => setProfilDropdownOpen(false)}
          >
            <button
              onClick={() => setProfilDropdownOpen(!profilDropdownOpen)}
              className="text-sm font-medium text-gray-700 hover:text-adpim-primary transition-colors py-1 flex items-center gap-1.5 group"
            >
              <span>Profil</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  profilDropdownOpen ? 'rotate-180 text-adpim-primary' : 'text-gray-400 group-hover:text-adpim-primary'
                }`}
              />
            </button>

            <AnimatePresence>
              {profilDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-2 w-64 z-50"
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-2 space-y-1 backdrop-blur-lg">
                    <button
                      onClick={() => {
                        setProfilDropdownOpen(false);
                        onOpenProfil('tentang-kami');
                      }}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Tentang Kami
                        </div>
                        <div className="text-[11px] text-gray-500">Visi, Misi & Tupoksi Biro Adpim</div>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setProfilDropdownOpen(false);
                        onOpenProfil('profil-pimpinan');
                      }}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Profil Pimpinan Daerah
                        </div>
                        <div className="text-[11px] text-gray-500">Gubernur, Wagub & Sekda</div>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setProfilDropdownOpen(false);
                        onOpenProfil('informasi-kepegawaian');
                      }}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Informasi Kepegawaian
                        </div>
                        <div className="text-[11px] text-gray-500">Struktur & Data ASN Biro</div>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Menu Layanan (Dropdown) */}
          <div
            className="relative"
            onMouseEnter={() => setLayananDropdownOpen(true)}
            onMouseLeave={() => setLayananDropdownOpen(false)}
          >
            <button
              onClick={() => setLayananDropdownOpen(!layananDropdownOpen)}
              className="text-sm font-medium text-gray-700 hover:text-adpim-primary transition-colors py-1 flex items-center gap-1.5 group"
            >
              <span>Layanan</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  layananDropdownOpen ? 'rotate-180 text-adpim-primary' : 'text-gray-400 group-hover:text-adpim-primary'
                }`}
              />
            </button>

            <AnimatePresence>
              {layananDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-2 space-y-1 backdrop-blur-lg">
                    {/* Submenu Foto Resmi Pimpinan */}
                    <button
                      onClick={() => {
                        setLayananDropdownOpen(false);
                        onOpenLayanan('foto-resmi');
                      }}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <UserCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Foto Resmi Pimpinan
                        </div>
                        <div className="text-[11px] text-gray-500">Unduh Foto Cetak HD</div>
                      </div>
                    </button>

                    {/* Submenu Foto Kegiatan Pimpinan */}
                    <button
                      onClick={() => {
                        setLayananDropdownOpen(false);
                        onOpenLayanan('foto-kegiatan');
                      }}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <Image className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Foto Kegiatan Pimpinan
                        </div>
                        <div className="text-[11px] text-gray-500">Dokumentasi & Album Liputan</div>
                      </div>
                    </button>

                    {/* Submenu Pidato Pimpinan */}
                    <button
                      onClick={() => {
                        setLayananDropdownOpen(false);
                        onOpenLayanan('pidato-pimpinan');
                      }}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Pidato Pimpinan
                        </div>
                        <div className="text-[11px] text-gray-500">Naskah Sambutan & Pidato</div>
                      </div>
                    </button>

                    <div className="my-1 border-t border-gray-100" />

                    {/* Submenu Agenda */}
                    <button
                      onClick={() => handleLinkClick('agenda')}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Agenda
                        </div>
                        <div className="text-[11px] text-gray-500">Jadwal & Agenda Pimpinan</div>
                      </div>
                    </button>

                    {/* Submenu Berita */}
                    <button
                      onClick={() => handleLinkClick('berita')}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <Newspaper className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Berita
                        </div>
                        <div className="text-[11px] text-gray-500">Rilis Kebijakan & Kabar Sulteng</div>
                      </div>
                    </button>

                    {/* Submenu Galeri */}
                    <button
                      onClick={() => handleLinkClick('galeri')}
                      className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/70 text-adpim-primary flex items-center justify-center shrink-0 group-hover:bg-adpim-primary group-hover:text-white transition-colors">
                        <Images className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900 group-hover:text-adpim-primary transition-colors">
                          Galeri
                        </div>
                        <div className="text-[11px] text-gray-500">Galeri Foto & Video Visual</div>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* PPID */}
          <button
            onClick={() => handleLinkClick('ppid', onOpenPpid)}
            className="text-sm font-medium text-gray-700 hover:text-adpim-primary transition-colors relative py-1 group"
          >
            PPID
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-adpim-primary transition-all duration-300 group-hover:w-full" />
          </button>
        </nav>

        {/* Right CTA Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => onNavigate('login')}
            className="px-3.5 py-2 rounded-full text-xs font-semibold border border-[#1A3628] text-[#1A3628] hover:bg-[#1A3628] hover:text-white transition-all flex items-center gap-1.5"
            title="Masuk ke Dashboard CMS Admin"
          >
            <span>Portal Admin</span>
          </button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('ruang-pers')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white transition-all duration-200 shadow-sm ${
              currentPage === 'ruang-pers'
                ? 'bg-adpim-primary shadow-md ring-2 ring-adpim-primary/30'
                : 'bg-adpim-primary hover:bg-adpim-primary-hover hover:shadow-md'
            }`}
          >
            <span>Ruang Pers</span>
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          </motion.button>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-200 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              <button
                onClick={() => handleLinkClick('hero')}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-adpim-primary hover:bg-gray-50"
              >
                Beranda
              </button>

              {/* Mobile Accordion: Profil */}
              <div className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => setMobileProfilOpen(!mobileProfilOpen)}
                  className="flex items-center justify-between w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-adpim-primary hover:bg-gray-50"
                >
                  <span>Profil</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileProfilOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileProfilOpen && (
                  <div className="pl-6 space-y-1 pt-1">
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenProfil('tentang-kami');
                      }}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Tentang Kami
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenProfil('profil-pimpinan');
                      }}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Profil Pimpinan Daerah
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenProfil('informasi-kepegawaian');
                      }}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Informasi Kepegawaian
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Accordion: Layanan */}
              <div className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => setMobileLayananOpen(!mobileLayananOpen)}
                  className="flex items-center justify-between w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-adpim-primary hover:bg-gray-50"
                >
                  <span>Layanan</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileLayananOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileLayananOpen && (
                  <div className="pl-6 space-y-1 pt-1">
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenLayanan('foto-resmi');
                      }}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Foto Resmi Pimpinan
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenLayanan('foto-kegiatan');
                      }}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Foto Kegiatan Pimpinan
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenLayanan('pidato-pimpinan');
                      }}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Pidato Pimpinan
                    </button>
                    <button
                      onClick={() => handleLinkClick('agenda')}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Agenda
                    </button>
                    <button
                      onClick={() => handleLinkClick('berita')}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Berita
                    </button>
                    <button
                      onClick={() => handleLinkClick('galeri')}
                      className="block w-full text-left px-3 py-1.5 rounded-md text-sm font-medium text-gray-600 hover:text-adpim-primary hover:bg-emerald-50"
                    >
                      Galeri
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleLinkClick('ppid', onOpenPpid)}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-adpim-primary hover:bg-gray-50"
              >
                PPID
              </button>

              <div className="pt-2 space-y-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate('login');
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-[#1A3628] border border-[#1A3628]"
                >
                  <span>Portal Admin CMS</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate('ruang-pers');
                  }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-white bg-adpim-primary shadow"
                >
                  <span>Ruang Pers</span>
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
