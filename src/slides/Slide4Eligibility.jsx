
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Cpu,
  Wrench,
  Users,
  Sparkles,
  ArrowRight,
  X,
  GraduationCap,
  Zap,
  Trophy,
  MousePointer2,
} from 'lucide-react';

const categories = [
  {
    id: 1,
    title: 'ARTS &',
    subtitle: 'SCIENCE',
    streams: 'B.Sc • BCA • B.Com • BBA • BA',
    icon: BookOpen,
    color: '#F2C744',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&auto=format&fit=crop&q=90',
    message: 'Your ideas deserve a bigger stage!',
    description:
      'Whether you are studying Computer Science, Commerce, Business or Arts, this is your opportunity to showcase your creativity and technical skills.',
    departments: ['B.Sc', 'BCA', 'B.Com', 'BBA', 'BA'],
  },
  {
    id: 2,
    title: 'ENGINEERING',
    subtitle: 'COLLEGES',
    streams: 'CSE • IT • ECE • MECH • CIVIL • AI',
    icon: Cpu,
    color: '#E75B4D',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=1600&auto=format&fit=crop&q=90',
    message: 'Think like an engineer. Create like an innovator!',
    description:
      'Bring your technical knowledge, innovative ideas and problem-solving skills. Challenge yourself and demonstrate what you can build.',
    departments: ['CSE', 'IT', 'ECE', 'MECH', 'CIVIL', 'AI'],
  },
  {
    id: 3,
    title: 'POLYTECHNIC',
    subtitle: 'INSTITUTIONS',
    streams: 'ALL DIPLOMA DISCIPLINES',
    icon: Wrench,
    color: '#63A76D',
    image:
      'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=1600&auto=format&fit=crop&q=90',
    message: 'Your practical skills can make a difference!',
    description:
      'Showcase your hands-on knowledge, technical abilities and creativity. Every diploma discipline has a chance to shine.',
    departments: ['All Diploma Disciplines'],
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const reveal = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.94,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Slide4Eligibility() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Automatic category spotlight
  useEffect(() => {
    const categoryTimer = setInterval(() => {
      setActiveCategory((prev) => (prev + 1) % categories.length);
    }, 3500);

    return () => clearInterval(categoryTimer);
  }, []);

  // Close popup using Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedCategory(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section className="
      eligibility-slide relative flex h-full w-full
      flex-col justify-between overflow-hidden
      bg-[#180027] px-7 py-4 text-white
      select-none sm:px-12 sm:py-5 md:px-16
    ">

      <style>{`
        .eligibility-slide {
          background:
            radial-gradient(ellipse at 50% 25%, rgba(125,45,190,.45), transparent 50%),
            radial-gradient(ellipse at 10% 85%, rgba(65,30,130,.35), transparent 40%),
            linear-gradient(145deg, #19002d 0%, #26003c 48%, #100019 100%);
        }

        .eligibility-card {
          background: linear-gradient(
            155deg,
            rgba(100,28,135,.78),
            rgba(30,0,50,.94)
          );
          border: 1px solid rgba(255,255,255,.13);
          box-shadow: 0 15px 40px rgba(0,0,0,.28);
          transition: border .35s ease, box-shadow .35s ease;
          backdrop-filter: blur(15px);
        }

        .eligibility-card.is-active {
          border: 1px solid rgba(255,220,101,.8);
          box-shadow:
            0 0 0 1px rgba(255,212,92,.12),
            0 18px 45px rgba(0,0,0,.4),
            0 0 35px rgba(155,70,220,.15);
        }

        .eligibility-card .eligibility-streams {
          color: rgba(255,255,255,.82);
        }

        .eligibility-card .eligibility-heading {
          color: #fff;
        }

        .eligibility-banner {
          background: rgba(255,255,255,.07);
          border: 1px solid rgba(255,255,255,.14);
          color: #fff;
          backdrop-filter: blur(15px);
        }

        .eligibility-footer {
          color: rgba(255,255,255,.72);
        }

        .image-overlay {
          background: linear-gradient(
            to top,
            rgba(18,0,30,.88),
            rgba(18,0,30,.05) 75%
          );
        }

        .glow-orb {
          filter: blur(85px);
          pointer-events: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .eligibility-card {
            transition: none;
          }
        }
      `}</style>

      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="glow-orb absolute -left-28 top-10 h-80 w-80 rounded-full bg-purple-600/25" />

        <div className="glow-orb absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-fuchsia-500/20" />

        <div className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,.8) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute right-[12%] top-[20%] text-white/10"
        >
          <Sparkles size={55} />
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity }}
          className="absolute bottom-[20%] left-[8%] text-white/10"
        >
          <Zap size={45} />
        </motion.div>

      </div>

      {/* HEADER */}

      <header className="relative z-10 flex shrink-0 flex-col items-center justify-center gap-2 text-center">

        <motion.img
          initial={{ opacity: 0, scale: 0.7, y: -15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          src="/assets/skillprologo.png"
          alt="SkillPro Logo"
          className="h-14 w-14 object-contain sm:h-16 sm:w-16"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <p className="mb-2 text-[9px] font-black uppercase tracking-[0.35em] text-purple-300 sm:text-[10px]">
            Your Opportunity Starts Here
          </p>

          <h1 className="text-3xl font-black leading-none tracking-[-0.05em] sm:text-5xl md:text-6xl">
            WHO CAN <span className="bg-gradient-to-r from-[#FFE17A] via-[#FFC94C] to-[#F6A6FF] bg-clip-text text-transparent">
              PARTICIPATE?
            </span>
          </h1>
        </motion.div>

      </header>

      {/* ELIGIBILITY BANNER */}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="eligibility-banner relative z-10 mx-auto flex w-full max-w-3xl items-center justify-center gap-3 rounded-2xl px-4 py-3 text-center sm:py-3.5"
      >

        <Users size={19} className="shrink-0 text-[#FFD45C]" />

        <h2 className="text-xs font-black tracking-wide sm:text-lg">
          OPEN TO ALL COLLEGES &amp; DEPARTMENTS
        </h2>

        <Sparkles size={17} className="shrink-0 text-[#FFD45C]" />

      </motion.div>

      {/* CATEGORY CARDS */}

      <motion.main
        variants={container}
        initial="hidden"
        animate="show"
        className="
          relative z-10 grid min-h-0 flex-1
          grid-cols-3 gap-3 py-3 sm:gap-6
        "
      >

        {categories.map((cat, index) => {
          const Icon = cat.icon;
          const isActive = activeCategory === index;

          return (
            <motion.button
              key={cat.id}
              type="button"
              variants={reveal}
              onClick={() => {
                setActiveCategory(index);
                setSelectedCategory(cat);
              }}
              whileHover={{
                y: -9,
                scale: 1.035,
                transition: { duration: 0.3 },
              }}
              whileTap={{ scale: 0.97 }}
              animate={{
                scale: isActive ? 1.025 : 1,
                y: isActive ? -5 : 0,
                transition: { duration: 0.7, ease: 'easeInOut' },
              }}
              className={`eligibility-card relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl text-left sm:rounded-3xl ${
                isActive ? 'is-active' : ''
              }`}
            >

              {/* IMAGE */}

              <div className="relative h-[43%] min-h-[110px] w-full overflow-hidden">

                <motion.img
                  src={cat.image}
                  alt={`${cat.title} ${cat.subtitle}`}
                  initial={{ scale: 1.12 }}
                  animate={{ scale: isActive ? 1.04 : 1 }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  className="h-full w-full object-cover"
                />

                <div className="image-overlay absolute inset-0" />

                <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-2.5 py-1.5 backdrop-blur-md">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />

                  <span className="text-[7px] font-black uppercase tracking-widest text-white sm:text-[9px]">
                    CATEGORY 0{cat.id}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md">
                  <ArrowRight size={16} />
                </div>

              </div>

              {/* CARD CONTENT */}

              <div className="flex flex-1 flex-col justify-between p-3 sm:p-5 md:p-6">

                <div>

                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: cat.id * 0.3,
                    }}
                    className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl"
                    style={{
                      backgroundColor: cat.color,
                      boxShadow: `0 5px 25px ${cat.color}35`,
                    }}
                  >
                    <Icon className="h-5 w-5 text-black sm:h-6 sm:w-6" />
                  </motion.div>

                  <h2 className="eligibility-heading break-words text-lg font-black leading-[1.05] tracking-[-0.05em] sm:text-2xl md:text-3xl">
                    {cat.title}
                    <br />
                    <span style={{ color: cat.color }}>
                      {cat.subtitle}
                    </span>
                  </h2>

                </div>

                <div className="eligibility-streams mt-3 border-t border-white/15 pt-3">

                  <p className="text-[8px] font-bold leading-relaxed tracking-wide sm:text-[11px]">
                    {cat.streams}
                  </p>

                  <div className="mt-3 flex items-center gap-1.5 text-[8px] font-black uppercase tracking-wider text-[#FFD45C] sm:text-[9px]">
                    Explore Category
                    <ArrowRight size={12} />
                  </div>

                </div>

              </div>

              {/* ACTIVE CARD INDICATOR */}

              {isActive && (
                <motion.div
                  layoutId="categoryActiveBorder"
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)`,
                  }}
                />
              )}

            </motion.button>
          );
        })}

      </motion.main>

      {/* INTERACTION PROMPT */}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="relative z-10 flex shrink-0 items-center justify-center gap-2 pb-1"
      >

        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <MousePointer2 size={14} className="text-[#FFD45C]" />
        </motion.div>

        <p className="text-[9px] font-bold tracking-wide text-purple-200 sm:text-[11px]">
          Hey Students! Tap your category to explore your opportunity
        </p>

        <Sparkles size={13} className="text-[#FFD45C]" />

      </motion.div>

      {/* FOOTER */}

      <footer className="
        relative z-10 flex shrink-0 items-center
        justify-between border-t border-white/10
        pt-2 eligibility-footer
      ">

        <img
          src="/assets/cadlogo.jpeg"
          alt="CADPOINT"
          className="h-8 w-auto max-w-[30%] object-contain sm:h-10"
        />

        <div className="flex items-center gap-1.5 text-[8px] font-black tracking-widest text-white/40 sm:text-[9px]">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
          SKILL PRO 2K27
        </div>

        <img
          src="/assets/ag.png"
          alt="AG NextGen Technologies"
          className="h-8 w-auto max-w-[30%] object-contain sm:h-10"
        />

      </footer>

      {/* INTERACTIVE CATEGORY POPUP */}

      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCategory(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#100019]/85 p-4 backdrop-blur-xl sm:p-8"
          >

            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 25 }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#48106A] via-[#28003F] to-[#160022] shadow-[0_25px_100px_rgba(0,0,0,.6)]"
            >

              {/* POPUP IMAGE */}

              <div className="relative h-40 overflow-hidden sm:h-52">

                <img
                  src={selectedCategory.image}
                  alt={selectedCategory.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#240037] via-black/20 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:bg-red-500"
                  aria-label="Close popup"
                >
                  <X size={19} />
                </button>

                <div className="absolute bottom-4 left-5 flex items-center gap-2">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-black"
                    style={{ backgroundColor: selectedCategory.color }}
                  >
                    {React.createElement(selectedCategory.icon, {
                      size: 22,
                    })}
                  </span>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-white/70">
                      YOUR CATEGORY
                    </p>
                    <h3 className="text-xl font-black text-white sm:text-2xl">
                      {selectedCategory.title} {selectedCategory.subtitle}
                    </h3>
                  </div>
                </div>

              </div>

              {/* POPUP CONTENT */}

              <div className="p-5 sm:p-7">

                <div className="flex items-center gap-2 text-[#FFD45C]">
                  <Sparkles size={17} />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em]">
                    A Message For You!
                  </p>
                </div>

                <h2 className="mt-3 text-xl font-black leading-tight text-white sm:text-2xl">
                  {selectedCategory.message}
                </h2>

                <p className="mt-3 text-xs leading-relaxed text-purple-100/75 sm:text-sm">
                  {selectedCategory.description}
                </p>

                {/* DEPARTMENTS */}

                <div className="mt-5">

                  <p className="mb-3 text-[10px] font-black uppercase tracking-widest text-purple-300">
                    Eligible Departments
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {selectedCategory.departments.map((department) => (
                      <span
                        key={department}
                        className="rounded-lg border border-white/10 bg-white/[0.08] px-3 py-2 text-[10px] font-bold text-white sm:text-xs"
                      >
                        {department}
                      </span>
                    ))}

                  </div>
                </div>

                {/* MOTIVATION BANNER */}

                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#FFD45C]/20 bg-[#FFD45C]/10 p-3 sm:p-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD45C] text-[#28003F]">
                    <Trophy size={21} />
                  </div>

                  <div>
                    <p className="text-xs font-black text-[#FFD45C] sm:text-sm">
                      Your Talent. Your Stage.
                    </p>

                    <p className="mt-1 text-[10px] text-purple-100/75 sm:text-xs">
                      Step forward, participate and make your mark!
                    </p>
                  </div>

                </div>

                {/* CLOSE ACTION */}

                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFD45C] to-[#F4B63F] py-3 text-xs font-black uppercase tracking-wider text-[#28003F] shadow-lg transition hover:brightness-110 sm:py-3.5"
                >
                  Got It! Let's Participate
                  <ArrowRight size={16} />
                </button>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
n