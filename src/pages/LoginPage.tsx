import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, ShieldCheck, CheckCircle } from 'lucide-react';
import logoSulteng from '../../assets/logosulteng.png';
import logoAdpim from '../../assets/Logo-05.png';

interface LoginPageProps {
  onLoginSuccess: (role?: string) => void;
  onExitToPublic: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onExitToPublic }) => {
  const [emailOrNip, setEmailOrNip] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!emailOrNip.trim()) {
      setErrorMsg('Silakan masukkan Email atau NIP Anda.');
      return;
    }
    if (!password) {
      setErrorMsg('Silakan masukkan kata sandi.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 600);
  };

  const handleQuickLogin = (email: string, pass: string) => {
    setEmailOrNip(email);
    setPassword(pass);
    setErrorMsg('');
  };

  const handleSendResetLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
    setTimeout(() => {
      setForgotSent(false);
      setShowForgotPasswordModal(false);
      setForgotEmail('');
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full flex bg-[#0F261C] text-slate-800 font-sans selection:bg-[#1A3628] selection:text-white">
      {/* Container Split Layout */}
      <div className="w-full flex min-h-screen">
        {/* LEFT PANEL: Dark Green Theme with Logos & Pattern */}
        <div className="hidden lg:flex lg:w-[50%] xl:w-[52%] bg-[#1A3628] relative flex-col items-center justify-center p-12 overflow-hidden border-r border-[#244A38]">
          {/* Decorative Pattern Background */}
          <div className="absolute inset-0 opacity-[0.07] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
          
          {/* Subtle Ambient Glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2D5A44]/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0F261C]/80 rounded-full blur-3xl pointer-events-none" />

          {/* Top Left Navigation Back to Public */}
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={onExitToPublic}
            className="absolute top-8 left-8 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white/80 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 transition-all group z-10"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Kembali ke Beranda</span>
          </motion.button>

          {/* Center Brand Identity Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center text-center max-w-lg px-6"
          >
            {/* Dual Logo Container */}
            <div className="flex items-center justify-center gap-6 mb-10 bg-white/5 p-5 rounded-3xl backdrop-blur-md border border-white/10 shadow-2xl">
              {/* Logo 1: Pemprov Sulteng */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/10 p-2.5 flex items-center justify-center border border-white/20 shadow-inner group"
              >
                <img
                  src={logoSulteng}
                  alt="Logo Provinsi Sulawesi Tengah"
                  className="w-full h-full object-contain filter drop-shadow-md group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/logosulteng.png';
                  }}
                />
              </motion.div>

              {/* Elegant Vertical Divider Line */}
              <div className="h-14 w-[1px] bg-gradient-to-b from-white/10 via-white/40 to-white/10" />

              {/* Logo 2: Biro Adpim (Logo-05) */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/10 p-2.5 flex items-center justify-center border border-white/20 shadow-inner group"
              >
                <img
                  src={logoAdpim}
                  alt="Logo Biro Administrasi Pimpinan"
                  className="w-full h-full object-contain filter drop-shadow-md group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/Logo-05.png';
                  }}
                />
              </motion.div>
            </div>

            {/* Main Branding Text */}
            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
              Portal Cerdas CMS
            </h1>
            <p className="mt-4 text-sm sm:text-base text-emerald-100/80 font-medium leading-relaxed max-w-md">
              Sistem Manajemen Konten Administrasi Pimpinan
            </p>

            {/* Official Badge */}
            <div className="mt-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Akses Terautentikasi Internal Pemprov Sulteng</span>
            </div>
          </motion.div>

          {/* Bottom Footer Credit on Left Side */}
          <div className="absolute bottom-8 left-0 right-0 text-center text-xs text-white/40 font-normal">
            Biro Administrasi Pimpinan • Pemerintah Provinsi Sulawesi Tengah
          </div>
        </div>

        {/* RIGHT PANEL: Clean White Modern Login Form */}
        <div className="w-full lg:w-[50%] xl:w-[48%] bg-white flex flex-col justify-between p-8 sm:p-12 lg:p-16 overflow-y-auto">
          {/* Mobile Top Header Option */}
          <div className="flex items-center justify-between lg:hidden mb-8">
            <button
              onClick={onExitToPublic}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#1A3628] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Beranda Utama</span>
            </button>
            <div className="flex items-center gap-2">
              <img src={logoSulteng} alt="Logo" className="w-7 h-7 object-contain" />
              <span className="font-extrabold text-sm text-[#1A3628]">ADPIM CMS</span>
            </div>
          </div>

          {/* Center Form Wrapper */}
          <div className="my-auto max-w-md w-full mx-auto">
            {/* Form Title Header */}
            <div className="mb-10 text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Selamat Datang
              </h2>
              <p className="mt-2 text-sm text-slate-500 font-normal">
                Silakan masuk menggunakan kredensial Anda.
              </p>
            </div>

            {/* Error Banner */}
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-600 flex items-center gap-2"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                <span>{errorMsg}</span>
              </motion.div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Field 1: EMAIL / NIP */}
              <div className="text-left">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2.5">
                  EMAIL / NIP
                </label>
                <div className="relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={emailOrNip}
                    onChange={(e) => setEmailOrNip(e.target.value)}
                    placeholder="Masukkan Email atau NIP"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A3628]/20 focus:border-[#1A3628] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Field 2: KATA SANDI */}
              <div className="text-left">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2.5">
                  KATA SANDI
                </label>
                <div className="relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-11 py-3.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A3628]/20 focus:border-[#1A3628] focus:bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                    aria-label="Toggle password view"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password Row */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2.5 cursor-pointer select-none text-slate-700 font-medium">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#1A3628] focus:ring-[#1A3628]/20 cursor-pointer accent-[#1A3628]"
                  />
                  <span>Ingat Saya</span>
                </label>

                <button
                  type="button"
                  onClick={() => setShowForgotPasswordModal(true)}
                  className="font-semibold text-[#9A5B32] hover:text-[#7A4524] hover:underline transition-colors focus:outline-none"
                >
                  Lupa Sandi?
                </button>
              </div>

              {/* Main Action Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-6 rounded-xl bg-[#1A3628] hover:bg-[#142A1F] text-white text-xs font-extrabold uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-75"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>MASUK</span>
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Fast Login Presets (Demo Mode Helper) */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-left">
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-3">
                Simulasi Kredensial Cepat (Demo):
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('superadmin@sultengprov.go.id', 'admin123')}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                >
                  ⚡ Super Admin
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('editor.berita@sultengprov.go.id', 'editor123')}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                >
                  📰 Editor Berita
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('admin.agenda@sultengprov.go.id', 'agenda123')}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                >
                  📅 Admin Agenda
                </button>
              </div>
            </div>
          </div>

          {/* Form Bottom Footer Copyright */}
          <div className="pt-8 text-center text-xs text-slate-400 font-normal">
            © 2024 Pemerintah Provinsi Sulawesi Tengah. All rights reserved.
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-left border border-slate-100"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-2">Lupa Kata Sandi?</h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
              Masukkan alamat email terdaftar Anda untuk menerima tautan pemulihan kata sandi akun CMS Biro Adpim.
            </p>

            {forgotSent ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-emerald-800 text-xs font-medium space-y-2">
                <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="font-bold">Tautan Pemulihan Dikirim!</p>
                <p>Silakan periksa kotak masuk email Anda.</p>
              </div>
            ) : (
              <form onSubmit={handleSendResetLink} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-2">
                    Email Terdaftar
                  </label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="contoh: nama@sultengprov.go.id"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:border-[#1A3628]"
                  />
                </div>
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotPasswordModal(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#1A3628] hover:bg-[#142A1F]"
                  >
                    Kirim Tautan
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};
