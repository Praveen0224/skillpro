
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket,
  MapPin,
  Sparkles,
  ArrowRight,
  Building2,
  Instagram,
  QrCode,
  CreditCard,
  ShieldCheck,
  ChevronRight,
  ScanLine,
  X,
} from 'lucide-react';
import { soundManager } from '../utils/sound';

const centers = [
  {
    id: 0,
    title: 'CAD POINT (Nagercoil)',
    description: 'Opposite Anna Stadium, Vadasery',
    tag: 'Authorized Training Center',
    icon: MapPin,
    color: '#2563EB',
  },
  {
    id: 1,
    title: 'CAD POINT (Marthandam)',
    description: ' near New Bus Stand, Marthandam.',
    tag: 'Authorized Training Center',
    icon: MapPin,
    color: '#0891B2',
  },
  {
    id: 2,
    title: 'AG NEXTGEN Technologies',
    description: 'Opposite Anna Stadium, Vadasery',
    tag: 'Technology Partner',
    icon: Building2,
    color: '#16A34A',
  },
];

const instagramPages = [
  {
    name: 'CADPOINT NAGERCOIL',
    handle: '@cadpoint_nagercoil',
    qr: '/assets/instagram-qr-1.jpeg',
  },
  {
    name: 'AG NEXTGEN',
    handle: '@ag_nextgen',
    qr: '/assets/instagram-qr-2.jpeg',
  },
  {
    name: 'CADPOINT MARTHANDAM',
    handle: '@cadpoint__marthandam',
    qr: '/assets/instagram-qr-3.jpeg',
  },
];

const paymentQr = '/assets/payment-qr.png';

export default function Slide10GrandFinale({ onOpenRegistration }) {
  const [activeCenter, setActiveCenter] = useState(0);
  const [selectedQr, setSelectedQr] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCenter((prev) => (prev + 1) % centers.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const handleJoin = () => {
    soundManager?.playChirp?.();
    onOpenRegistration?.();
  };

  const openQr = (qr, name) => {
    setSelectedQr({ image: qr, name });
  };

  return (
    <section className="relative isolate flex h-full w-full flex-col overflow-hidden bg-[#F7FAFF] px-4 py-3 text-[#10294A] select-none sm:px-6 md:px-8 lg:px-10">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-28 -top-36 h-[390px] w-[390px] rounded-full bg-cyan-200/40 blur-[100px]" />
        <div className="absolute -bottom-36 -left-28 h-[390px] w-[390px] rounded-full bg-blue-200/40 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'radial-gradient(#2563EB 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      {/* HEADER */}
      <header className="relative z-10 flex shrink-0 items-center justify-between border-b border-blue-100/80 pb-2 sm:pb-2.5">

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="mb-1 flex items-center gap-2 text-[9px] font-black tracking-[0.24em] text-blue-600 sm:text-[10px]">
            <span className="h-1 w-6 rounded-full bg-blue-600" />
            SKILL PRO 2K27
          </p>

          <h1 className="text-2xl font-black leading-none tracking-tight sm:text-3xl md:text-4xl">
            GRAND <span className="text-blue-600">FINALE</span>
          </h1>

          <p className="mt-1 text-[9px] font-semibold text-slate-500 sm:text-[10px]">
            Be the Next Winner!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 100, delay: 0.15 }}
          className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white p-2 shadow-[0_8px_24px_rgba(37,99,235,0.12)] sm:h-[68px] sm:w-[68px]"
        >
          <img
            src="/assets/skillprologo.png"
            alt="SkillPro Logo"
            className="relative z-10 h-full w-full object-contain"
          />
          <Sparkles size={14} className="absolute -right-1 -top-1 text-amber-400" />
        </motion.div>
      </header>

      {/* MAIN CONTENT */}
      <main className="relative z-10 grid min-h-0 flex-1 grid-cols-1 gap-3 py-3 lg:grid-cols-[minmax(0,1.02fr)_minmax(390px,0.98fr)] lg:gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(440px,0.95fr)]">

        {/* LEFT PANEL - LARGE PAYMENT QR */}
        <section className="relative flex min-h-[300px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[24px] border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-yellow-50 to-white px-4 py-5 text-center shadow-[0_12px_36px_rgba(180,130,20,0.12)] lg:min-h-0">

          <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-amber-200/70 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-yellow-100 blur-2xl" />

          <div className="relative z-10 mb-2 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-[9px] font-black uppercase tracking-[0.14em] text-amber-800 sm:text-[10px]">
            <CreditCard size={14} />
            Registration Payment
          </div>

          <h3 className="relative z-10 text-xl font-black leading-tight text-[#10294A] sm:text-2xl">
            SCAN &amp; PAY
          </h3>

          <p className="relative z-10 mt-1 text-[10px] font-semibold text-amber-800 sm:text-xs">
            Scan the QR code to complete your registration
          </p>

          <motion.button
            type="button"
            onClick={() => openQr(paymentQr, 'Registration Payment')}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.97 }}
            className="relative z-10 mt-3 flex min-h-0 w-full flex-1 cursor-pointer items-center justify-center"
            aria-label="Enlarge payment QR code"
          >
            <div className="relative flex aspect-square h-full max-h-[440px] min-h-[180px] items-center justify-center rounded-2xl border-[8px] border-white bg-white p-2 shadow-[0_12px_32px_rgba(15,23,42,0.16)] sm:border-[10px] sm:p-3">

              <img
                src={paymentQr}
                alt="Registration Payment QR code"
                className="h-full w-full object-contain"
              />

              <span className="pointer-events-none absolute -left-2 -top-2 h-7 w-7 rounded-tl-lg border-l-[3px] border-t-[3px] border-amber-500" />
              <span className="pointer-events-none absolute -right-2 -top-2 h-7 w-7 rounded-tr-lg border-r-[3px] border-t-[3px] border-amber-500" />
              <span className="pointer-events-none absolute -bottom-2 -left-2 h-7 w-7 rounded-bl-lg border-b-[3px] border-l-[3px] border-amber-500" />
              <span className="pointer-events-none absolute -bottom-2 -right-2 h-7 w-7 rounded-br-lg border-b-[3px] border-r-[3px] border-amber-500" />

            </div>
          </motion.button>

          <div className="relative z-10 mt-3 flex shrink-0 items-center gap-2 text-[10px] font-bold text-amber-800 sm:text-xs">
            <ScanLine size={15} />
            Click QR to enlarge | Secure your entry now
          </div>
        </section>

        {/* RIGHT PANEL - INSTAGRAM QR CODES */}
        <aside className="flex min-h-0 min-w-0 flex-col">

          <section className="flex min-h-0 flex-1 flex-col rounded-[22px] border border-blue-100 bg-white/95 p-3 shadow-[0_10px_30px_rgba(30,64,175,0.08)] sm:p-4">

            <div className="mb-3 flex shrink-0 items-center justify-between gap-2">

              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-blue-600 sm:text-[10px]">
                  Stay Connected
                </p>

                <h3 className="text-base font-black text-[#10294A] sm:text-lg">
                  Follow Our Instagram
                </h3>
              </div>

              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-50">
                <Instagram className="h-5 w-5 text-pink-600" />
              </span>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-3 gap-2 sm:gap-3">

              {instagramPages.map((page, index) => (
                <motion.button
                  key={page.name}
                  type="button"
                  onClick={() => openQr(page.qr, page.name)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + index * 0.1 }}
                  whileHover={{ y: -4, scale: 1.025 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex min-w-0 cursor-pointer flex-col items-center justify-center rounded-xl border border-slate-100 bg-slate-50/90 p-2 sm:p-3"
                >

                  <div className="flex aspect-square w-full items-center justify-center rounded-lg border border-slate-100 bg-white p-2 sm:p-3">

                    <img
                      src={page.qr}
                      alt={`${page.name} Instagram QR code`}
                      className="h-full w-full object-contain"
                    />

                  </div>

                  <span className="mt-2 w-full truncate text-center text-[8px] font-black text-slate-700 sm:text-[10px]">
                    {page.name}
                  </span>

                  <span className="mt-1 w-full truncate text-center text-[8px] text-slate-500 sm:text-[9px]">
                    {page.handle}
                  </span>

                </motion.button>
              ))}

            </div>

            <p className="mt-3 shrink-0 text-center text-[9px] font-semibold text-slate-500 sm:text-[10px]">
              Click or scan to follow our pages
            </p>

          </section>
        </aside>
      </main>

      {/* CONTACT CENTERS */}
      <section className="relative z-10 shrink-0 pt-0.5">

        <div className="mb-2 flex items-center justify-center gap-2">
          <span className="h-px w-6 bg-blue-200" />

          <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-500 sm:text-[10px]">
            Connect With Our Centers
          </p>

          <span className="h-px w-6 bg-blue-200" />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">

          {centers.map((center, index) => {
            const Icon = center.icon;
            const isActive = activeCenter === index;

            return (
              <motion.button
                key={center.id}
                type="button"
                onClick={() => setActiveCenter(index)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                className={`relative flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border px-3 py-2.5 text-left transition-all sm:px-3.5 sm:py-3 ${
                  isActive
                    ? 'border-blue-200 bg-white shadow-[0_5px_16px_rgba(37,99,235,0.10)]'
                    : 'border-slate-200 bg-white/75'
                }`}
              >

                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-10 sm:w-10"
                  style={{
                    backgroundColor: `${center.color}15`,
                    color: center.color,
                  }}
                >
                  <Icon size={19} />
                </span>

                <span className="min-w-0 flex-1">

                  <span className="block truncate text-[10px] font-black text-[#10294A] sm:text-xs">
                    {center.title}
                  </span>

                  <span className="mt-1 block text-[9px] font-medium leading-snug text-slate-600 sm:text-[10px]">
                    {center.description}
                  </span>

                  <span
                    className="mt-1 flex items-center gap-1 text-[8px] font-bold sm:text-[9px]"
                    style={{ color: center.color }}
                  >
                    <ShieldCheck size={11} />
                    {center.tag}
                  </span>

                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-1 block overflow-hidden text-[8px] font-bold text-blue-600 sm:text-[9px]"
                      >
                        Selected Contact Center
                      </motion.span>
                    )}
                  </AnimatePresence>

                </span>

                <ChevronRight size={15} className="shrink-0 text-slate-400" />

                {isActive && (
                  <motion.span
                    layoutId="activeCenterIndicator"
                    className="absolute bottom-0 left-0 top-0 w-1 rounded-full"
                    style={{ backgroundColor: center.color }}
                  />
                )}

              </motion.button>
            );
          })}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 mt-2 flex shrink-0 items-center justify-between gap-3 border-t border-slate-200/80 pt-1.5">

        <motion.img
          src="/assets/cadlogo.jpeg"
          alt="CADPOINT Logo"
          whileHover={{ scale: 1.04 }}
          className="h-6 w-auto max-w-[30%] object-contain object-left sm:h-8"
        />

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

          <span className="text-[7px] font-black uppercase tracking-[0.18em] text-slate-400 sm:text-[9px]">
            SKILL PRO 2K27
          </span>
        </div>

        <motion.img
          src="/assets/ag.png"
          alt="AG NextGen Technologies Logo"
          whileHover={{ scale: 1.04 }}
          className="h-6 w-auto max-w-[30%] object-contain object-right sm:h-8"
        />

      </footer>

      {/* QR ENLARGE MODAL */}
      <AnimatePresence>
        {selectedQr && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedQr(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md sm:p-8"
          >

            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[480px] flex-col items-center rounded-3xl border border-white/30 bg-white p-5 shadow-2xl sm:p-8"
            >

              <button
                type="button"
                onClick={() => setSelectedQr(null)}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-red-100 hover:text-red-600"
                aria-label="Close QR preview"
              >
                <X size={20} />
              </button>

              <div className="mb-4 flex items-center gap-2 text-blue-600">
                <QrCode size={20} />
                <span className="text-xs font-black uppercase tracking-widest">
                  QR Code
                </span>
              </div>

              <h3 className="mb-5 text-center text-lg font-black text-[#10294A] sm:text-xl">
                {selectedQr.name}
              </h3>

              <div className="w-full max-w-[340px] rounded-2xl border-[8px] border-slate-100 bg-white p-3 shadow-lg sm:border-[10px] sm:p-4">

                <img
                  src={selectedQr.image}
                  alt={`${selectedQr.name} enlarged QR code`}
                  className="aspect-square h-auto w-full object-contain"
                />

              </div>

              <p className="mt-5 text-center text-xs font-semibold text-slate-500">
                Scan this QR code using your mobile camera
              </p>

              <button
                type="button"
                onClick={() => setSelectedQr(null)}
                className="mt-5 rounded-xl bg-blue-600 px-8 py-2.5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-blue-700"
              >
                Close
              </button>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
