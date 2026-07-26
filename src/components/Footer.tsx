import React from 'react';
import { MapPin, Mail, Phone, Instagram, Youtube, Facebook, Twitter, ChevronRight } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: 'home' | 'ruang-pers' | 'login' | 'admin', sectionId?: string) => void;
  onOpenPressRoom?: () => void;
  onOpenPpid?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPressRoom, onOpenPpid }) => {
  const handleNav = (page: 'home' | 'ruang-pers' | 'login' | 'admin', sectionId?: string) => {
    if (onNavigate) {
      onNavigate(page, sectionId);
    }
  };

  return (
    <footer className="bg-[#1A3628] text-white pt-16 pb-8 border-t border-[#244A38] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#244A38]">
          
          {/* Kolom 1: Logo, Alamat Lengkap, Email, Telepon */}
          <div className="space-y-4">
            <button
              onClick={() => handleNav('home', 'hero')}
              className="flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                <img
                  src="/assets/logosulteng.png"
                  alt="Logo Sulteng"
                  className="w-6 h-6 object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-wider flex items-center gap-1">
                  ADPIM
                  <span className="w-1.5 h-1.5 rounded-full bg-adpim-primary" />
                </span>
                <span className="text-[9px] tracking-widest text-gray-400 uppercase font-semibold -mt-1">
                  SULAWESI TENGAH
                </span>
              </div>
            </button>

            <p className="text-xs text-gray-400 leading-relaxed font-normal">
              Biro Administrasi Pimpinan Sekretariat Daerah Provinsi Sulawesi Tengah. Pusat komunikasi strategis dan transparansi agenda pimpinan daerah.
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-adpim-primary shrink-0 mt-0.5" />
                <span className="leading-tight">
                  Jl. Sam Ratulangi No. 101, Besusu Barat, Palu Timur, Kota Palu, Sulawesi Tengah 94111
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-adpim-primary shrink-0" />
                <a href="mailto:humas@sultengprov.go.id" className="hover:text-white transition-colors">
                  humas@sultengprov.go.id
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-adpim-primary shrink-0" />
                <a href="tel:+62451421111" className="hover:text-white transition-colors">
                  (0451) 421111 / 0811-4500-000
                </a>
              </div>
            </div>
          </div>

          {/* Kolom 2: Tautan Cepat (Agenda, Berita, Admin) */}
          <div>
            <h4 className="text-xs font-bold text-adpim-primary uppercase tracking-widest mb-4">
              Tautan Cepat
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <button
                  onClick={() => handleNav('home', 'hero')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group"
                >
                  <ChevronRight className="w-3 h-3 text-gray-500 group-hover:text-adpim-primary transition-colors" />
                  <span>Beranda Utama</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('home', 'agenda')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group"
                >
                  <ChevronRight className="w-3 h-3 text-gray-500 group-hover:text-adpim-primary transition-colors" />
                  <span>Agenda Pimpinan Daerah</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('home', 'berita')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group"
                >
                  <ChevronRight className="w-3 h-3 text-gray-500 group-hover:text-adpim-primary transition-colors" />
                  <span>Berita & Rilis Kebijakan</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('ruang-pers')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group"
                >
                  <ChevronRight className="w-3 h-3 text-gray-500 group-hover:text-adpim-primary transition-colors" />
                  <span>Halaman Ruang Pers & Media Kit</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('login')}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group font-semibold text-emerald-300"
                >
                  <ChevronRight className="w-3 h-3 text-adpim-primary" />
                  <span>Portal Admin CMS</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Layanan PPID (Permohonan Info, Daftar Dokumen) */}
          <div>
            <h4 className="text-xs font-bold text-adpim-primary uppercase tracking-widest mb-4">
              Layanan PPID
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <button
                  onClick={onOpenPpid}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group"
                >
                  <ChevronRight className="w-3 h-3 text-gray-500 group-hover:text-adpim-primary transition-colors" />
                  <span>Permohonan Informasi Publik</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPpid}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group"
                >
                  <ChevronRight className="w-3 h-3 text-gray-500 group-hover:text-adpim-primary transition-colors" />
                  <span>Daftar Dokumen Renstra & Renja</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPpid}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group"
                >
                  <ChevronRight className="w-3 h-3 text-gray-500 group-hover:text-adpim-primary transition-colors" />
                  <span>Maklumat Pelayanan Informasi</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPpid}
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-left group"
                >
                  <ChevronRight className="w-3 h-3 text-gray-500 group-hover:text-adpim-primary transition-colors" />
                  <span>Standard Operating Procedure (SOP)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Ikon Sosial Media (IG, YouTube) Desain Outline Melingkar */}
          <div>
            <h4 className="text-xs font-bold text-adpim-primary uppercase tracking-widest mb-4">
              Media Sosial Resmi
            </h4>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Ikuti saluran komunikasi resmi Biro Adpim Sulawesi Tengah untuk pembaruan terkini.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Biro Adpim"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-adpim-primary hover:bg-adpim-primary/20 transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Biro Adpim"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-adpim-primary hover:bg-adpim-primary/20 transition-all duration-300"
              >
                <Youtube className="w-4 h-4" />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Biro Adpim"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-adpim-primary hover:bg-adpim-primary/20 transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter Biro Adpim"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-300 hover:text-white hover:border-adpim-primary hover:bg-adpim-primary/20 transition-all duration-300"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar matching user request Copyright © 2026 */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-normal gap-4">
          <div>
            Copyright © 2026 Biro Adpim Provinsi Sulawesi Tengah. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-gray-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-gray-300 transition-colors">
              Terms of Service
            </a>
            <a href="#sitemap" className="hover:text-gray-300 transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
