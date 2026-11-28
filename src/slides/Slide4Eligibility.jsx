import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const categories = [
  {
    id: 1,
    title: 'ARTS &',
    subtitle: 'SCIENCE',
    streams: 'B.Sc • BCA • B.Com • BBA • BA',
    color: '#F2C744',
    image: '/image.png',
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
    color: '#E75B4D',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=2000&auto=format&fit=crop&q=95',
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
    color: '#63A76D',
    image:
      'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=2000&auto=format&fit=crop&q=95',
    message: 'Your practical skills can make a difference!',
    description:
      'Showcase your hands-on knowledge, technical abilities and creativity. Every diploma discipline has a chance to shine.',
    departments: ['All Diploma Disciplines'],
  },
];

export default function Slide4Eligibility() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCategory((current) => (current + 1) % categories.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCategory(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openCategory = (category) => {
    const index = categories.findIndex((item) => item.id === category.id);
    setActiveCategory(index);
    setSelectedCategory(category);
  };

  const category = categories[activeCategory];

  return (
    <section className="eligibility-slide relative flex h-full w-full flex-col overflow-hidden px-5 py-4 text-white select-none sm:px-10 sm:py-5 md:px-14">
      <style>{`
        .eligibility-slide {
          background:
            radial-gradient(ellipse at 50% 20%, rgba(125,45,190,.28), transparent 52%),
            linear-gradient(145deg, #19002d 0%, #26003c 48%, #100019 100%);
        }

        .college-card {
          border: 1px solid rgba(255,255,255,.16);
          box-shadow: 0 18px 50px rgba(0,0,0,.3);
          background: #1b0928;
        }

        .college-card-image {
          transition: transform .8s ease;
        }

        .college-card:hover .college-card-image {
          transform: scale(1.035);
        }

        .image-shade {
          background: linear-gradient(
            180deg,
            rgba(12,0,22,.08) 0%,
            rgba(12,0,22,.12) 35%,
            rgba(12,0,22,.88) 100%
          );
        }

        .hero-shade {
          background: linear-gradient(
            180deg,
            rgba(12,0,22,.08) 0%,
            rgba(12,0,22,.25) 40%,
            rgba(12,0,22,.92) 100%
          );
        }

        .category-title {
          text-shadow: 0 3px 18px rgba(0,0,0,.5);
        }

        @media (prefers-reduced-motion: reduce) {
          .college-card-image {
            transition: none;
          }
        }
      `}</style>

      {/* Header */}
      <header className="relative z-10 flex shrink-0 items-center justify-center gap-3 pb-4 text-center">
        <img
          src="/assets/skillprologo.png"
          alt="SkillPro Logo"
          className="h-11 w-11 object-contain sm:h-14 sm:w-14"
        />
        <div>
          <p className="mb-1 text-[8px] font-bold uppercase tracking-[0.25em] text-purple-300 sm:text-[10px]">
            SkillPro 2K27
          </p>
          <h1 className="text-2xl font-black leading-none tracking-tight sm:text-4xl md:text-5xl">
            WHO CAN{' '}
            <span className="bg-gradient-to-r from-[#FFE17A] to-[#F6A6FF] bg-clip-text text-transparent">
              PARTICIPATE?
            </span>
          </h1>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 grid min-h-0 flex-1 grid-cols-1 gap-4 pb-3 md:grid-cols-[0.9fr_1.5fr] md:gap-6">
        {/* Left: full-image category card */}
        <div className="flex min-h-0 flex-col">
          <div className="mb-3 shrink-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-purple-300 sm:text-[10px]">
              Eligibility
            </p>
            <h2 className="mt-1 text-lg font-black sm:text-2xl">
              COLLEGE CATEGORIES
            </h2>
          </div>

          <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-3xl md:min-h-0">
            <AnimatePresence mode="wait">
              <motion.button
                key={category.id}
                type="button"
                onClick={() => openCategory(category)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="college-card group absolute inset-0 h-full w-full overflow-hidden rounded-3xl text-left"
              >
                <img
                  src={category.image}
                  alt={`${category.title} ${category.subtitle}`}
                  className="college-card-image absolute inset-0 h-full w-full object-cover"
                />
                <div className="image-shade absolute inset-0" />

                <div className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:text-[10px]">
                  Category 0{category.id}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <div
                    className="mb-3 h-1 w-12 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <h2 className="category-title text-3xl font-black leading-[1.02] tracking-tight sm:text-4xl md:text-5xl">
                    {category.title}
                    <span
                      className="mt-1 block"
                      style={{ color: category.color }}
                    >
                      {category.subtitle}
                    </span>
                  </h2>
                  <p className="mt-3 max-w-sm text-[10px] font-semibold leading-relaxed text-white/90 sm:text-xs">
                    {category.streams}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-3">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white sm:text-[10px]">
                      Tap to view details
                    </span>
                    <span className="text-xs font-bold text-white/80">
                      {activeCategory + 1} / {categories.length}
                    </span>
                  </div>
                </div>
              </motion.button>
            </AnimatePresence>
          </div>

          <div className="mt-3 flex shrink-0 gap-2">
            {categories.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCategory(index)}
                aria-label={`Show ${item.title} ${item.subtitle}`}
                className={`h-1.5 flex-1 rounded-full transition-all ${activeCategory === index ? 'opacity-100' : 'bg-white/20'
                  }`}
                style={
                  activeCategory === index
                    ? { backgroundColor: item.color }
                    : undefined
                }
              />
            ))}
          </div>
        </div>

        {/* Right: supporting image and concise message */}
        <div className="relative flex min-h-[280px] flex-col overflow-hidden rounded-3xl border border-white/15 md:min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 1.025 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <img
                src={category.image}
                alt={`${category.title} students`}
                className="h-full w-full object-cover"
              />
              <div className="hero-shade absolute inset-0" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 mt-auto p-5 sm:p-8 md:p-10">
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.22em] text-purple-200 sm:text-[10px]">
              Open to all colleges & departments
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <h2 className="max-w-xl text-2xl font-black leading-tight sm:text-4xl md:text-5xl">
                  {category.message}
                </h2>
                <p className="mt-3 max-w-lg text-[10px] leading-relaxed text-white/85 sm:text-sm">
                  {category.description}
                </p>
                <button
                  type="button"
                  onClick={() => openCategory(category)}
                  className="mt-5 rounded-xl bg-[#FFD45C] px-5 py-3 text-[9px] font-black uppercase tracking-wider text-[#28003F] transition hover:brightness-110 sm:text-[11px]"
                >
                  Explore category
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex shrink-0 items-center justify-between border-t border-white/10 pt-3">
        <img
          src="/assets/cadlogo.jpeg"
          alt="CAD POINT"
          className="h-8 w-auto max-w-[30%] object-contain sm:h-10"
        />
        <span className="text-[8px] font-black tracking-[0.18em] text-white/55 sm:text-[10px]">
          SKILL PRO 2K27
        </span>
        <img
          src="/assets/ag.png"
          alt="AG NextGen Technologies"
          className="h-8 w-auto max-w-[30%] object-contain sm:h-10"
        />
      </footer>

      {/* Category details popup */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCategory(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#100019]/85 p-4 backdrop-blur-lg sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#26003c] shadow-2xl"
            >
              <div className="relative h-40 sm:h-52">
                <img
                  src={selectedCategory.image}
                  alt={`${selectedCategory.title} ${selectedCategory.subtitle}`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#26003c] to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  aria-label="Close popup"
                  className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-2 text-sm font-bold text-white"
                >
                  Close
                </button>
                <h2 className="absolute bottom-4 left-5 text-2xl font-black text-white sm:text-3xl">
                  {selectedCategory.title} {selectedCategory.subtitle}
                </h2>
              </div>

              <div className="p-5 sm:p-7">
                <p className="text-sm font-bold text-[#FFD45C]">
                  {selectedCategory.message}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-purple-100/80 sm:text-sm">
                  {selectedCategory.description}
                </p>

                <div className="mt-5">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-purple-300">
                    Eligible departments
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedCategory.departments.map((department) => (
                      <span
                        key={department}
                        className="rounded-lg border border-white/15 bg-white/[0.08] px-3 py-2 text-[10px] font-bold text-white sm:text-xs"
                      >
                        {department}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="mt-6 w-full rounded-xl bg-[#FFD45C] py-3 text-xs font-black uppercase tracking-wider text-[#28003F] transition hover:brightness-110"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
