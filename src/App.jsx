import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Download, Feather, Shield, Zap, Moon, Settings, MousePointerClick, Puzzle, Command, Archive, FileText, Layers } from 'lucide-react';

// --- Background Components ---
const BackgroundAmbient = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#f8fafc]">
      <div className="noise-overlay"></div>

      {/* Slow moving gradient blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#1C7C54]/15 blur-[120px] animate-drift-1 mix-blend-multiply"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#1C7C54]/15 blur-[150px] animate-drift-2 mix-blend-multiply"></div>
      <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] rounded-full bg-[#1C7C54]/10 blur-[100px] animate-drift-3 mix-blend-multiply"></div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMEwwIDQwWk0wIDBMNDAgMFoiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIi8+PC9zdmc+')] opacity-60"></div>
    </div>
  );
};

// --- Navbar ---
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const featuresEl = document.getElementById('features');
      const installationEl = document.getElementById('installation');

      let currentSection = 'home';

      if (featuresEl) {
        const rect = featuresEl.getBoundingClientRect();
        // If features section top is above the viewport middle, make it active
        if (rect.top <= window.innerHeight / 2) {
          currentSection = 'features';
        }
      }

      if (installationEl) {
        const rect = installationEl.getBoundingClientRect();
        // If installation section top is above the viewport middle, make it active
        if (rect.top <= window.innerHeight / 2) {
          currentSection = 'installation';
        }
      }

      setActiveSection(currentSection);

      // Hide navbar when we reach the setup (installation) section or below
      if (installationEl) {
        const rect = installationEl.getBoundingClientRect();
        // rect.top is the distance from the viewport top to the top of the installation section.
        // When rect.top <= 150, the user has reached the setup section, so hide the navbar.
        // This ensures the navbar and footer (which is below the setup) are never visible together.
        if (rect.top <= 150) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6 transition-all duration-500">
      <motion.nav
        layout
        initial={{ opacity: 0, y: -10 }}
        animate={{
          opacity: isVisible ? 1 : 0,
          y: isVisible ? 0 : -100,
          pointerEvents: isVisible ? "auto" : "none",
          maxWidth: isScrolled ? "600px" : "1150px",
          borderRadius: isScrolled ? "9999px" : "20px",
          backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.75)" : "transparent",
          borderWidth: isScrolled ? "1px" : "0px",
          borderColor: isScrolled ? "rgba(0, 0, 0, 0.08)" : "transparent",
          paddingLeft: isScrolled ? "32px" : "24px",
          paddingRight: isScrolled ? "32px" : "24px",
          paddingTop: isScrolled ? "16px" : "18px",
          paddingBottom: isScrolled ? "16px" : "18px",
          boxShadow: isScrolled ? "0 15px 40px rgba(0, 0, 0, 0.04)" : "0 8px 32px rgba(0, 0, 0, 0.01)"
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full flex items-center justify-between backdrop-blur-xl"
      >
        <a href="#" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <span className="text-sm md:text-[15px] font-bold tracking-wider text-slate-800 uppercase font-okine">Hover Dictionary</span>
        </a>
        <div className="flex items-center gap-8 md:gap-10">
          <a
            href="#features"
            className={`relative py-1 text-[13px] md:text-[14px] font-semibold tracking-wide uppercase font-okine transition-colors duration-300 ${activeSection === 'features' ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
              }`}
          >
            Features
            {activeSection === 'features' && (
              <motion.div
                layoutId="navbar-active"
                className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-emerald-600 rounded-full"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </a>
          <a
            href="#installation"
            className={`relative py-1 text-[13px] md:text-[14px] font-semibold tracking-wide uppercase font-okine transition-colors duration-300 ${activeSection === 'installation' ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
              }`}
          >
            Installation
            {activeSection === 'installation' && (
              <motion.div
                layoutId="navbar-active"
                className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-emerald-600 rounded-full"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </a>
        </div>
      </motion.nav>
    </div>
  );
};

// --- Hero Section (Centered text) ---
const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 pt-36 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="flex flex-col items-center text-center max-w-4xl mx-auto z-10"
      >
        <h1 className="flex flex-col items-center text-center mb-8 gap-2">
          <span className="font-citadel text-3xl md:text-[48px] text-[#1C7C54] tracking-wide block">
            Understand words
          </span>
          <span className="font-helvetica text-4xl md:text-[52px] font-bold tracking-tighter text-slate-800 block uppercase leading-[1.05]">
            without leaving your flow.
          </span>
        </h1>

        <p className="font-netflix text-[17px] md:text-[15px] text-slate-600 max-w-2xl mb-12 leading-relaxed tracking-wide font-normal">
          Hold <kbd className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded text-xs text-slate-700 mx-1 font-mono align-middle">ALT</kbd> and hover over any word to instantly understand it. <br className="hidden md:block" />Crafted to blend into your daily reading routines.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a href="https://github.com/Nisxzn/hover-2-know/archive/refs/heads/main.zip" download className="btn-primary-glass flex items-center gap-2 px-8 py-4 rounded-full text-white font-medium transition-all group">
            <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
            Download Extension
          </a>
          <a href="#installation" className="btn-glass flex items-center gap-2 px-8 py-4 rounded-full text-slate-600 font-medium hover:text-slate-800 transition-all">
            View Installation
          </a>
        </div>
      </motion.div>
    </section>
  );
};

// --- Interactive Mockup Section ---
const MockupSection = ({ words, hoveredWord, setHoveredWord }) => {
  return (
    <section className="relative px-6 pb-24 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        className="relative w-full max-w-3xl z-20 perspective-1000"
      >
        <div className="glass-panel-glow rounded-2xl p-1 md:p-2 rotate-x-12 transform-gpu shadow-2xl">
          <div className="bg-white/80 backdrop-blur-xl rounded-xl border border-slate-200/50 p-8 md:p-12 relative overflow-hidden">

            {/* Mockup Header */}
            <div className="flex items-center gap-2 mb-8 opacity-80">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
            </div>

            {/* Mockup Content */}
            <div className="font-outfit text-xl md:text-2xl leading-relaxed text-slate-700 max-w-2xl font-light">
              {words.map((segment, idx) => (
                segment.dict ? (
                  <span
                    key={idx}
                    className="relative inline-block cursor-help transition-colors duration-300 hover:text-emerald-700 underline decoration-emerald-500/40 decoration-dashed underline-offset-4 font-normal"
                    onMouseEnter={() => setHoveredWord(segment)}
                    onMouseLeave={() => setHoveredWord(null)}
                  >
                    {segment.text}
                    {/* Inline Tooltip for mockup */}
                    <AnimatePresence>
                      {hoveredWord === segment && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-72 glass-panel p-4 rounded-xl text-left shadow-2xl z-50 pointer-events-none"
                        >
                          <div className="flex justify-between items-baseline mb-1 border-b border-slate-100 pb-2">
                            <span className="text-slate-800 font-semibold text-base">{segment.text}</span>
                            <span className="text-slate-500 text-xs font-mono">{segment.dict.phonetic}</span>
                          </div>
                          <div className="mt-2">
                            <span className="text-[10px] uppercase tracking-wider text-emerald-700 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">{segment.dict.pos}</span>
                          </div>
                          <p className="text-slate-600 text-sm mt-2 font-light leading-relaxed">{segment.dict.def}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </span>
                ) : (
                  <span key={idx}>{segment.text}</span>
                )
              ))}
            </div>
          </div>
        </div>

        {/* Soft glow under the mockup */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-emerald-500/10 blur-[60px] -z-10"></div>
      </motion.div>
    </section>
  );
};

// --- Features Section ---
const Features = () => {
  const features = [
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.1" />
        </svg>
      ),
      title: "Instant Meanings",
      desc: "A swift, non-disruptive overlay that fades in perfectly when you need it."
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="6" width="12" height="12" rx="2" strokeOpacity="0.4" />
          <rect x="9" y="9" width="12" height="12" rx="2" fill="currentColor" fillOpacity="0.1" />
          <circle cx="15" cy="15" r="1.5" className="fill-current" />
        </svg>
      ),
      title: "Zero Tab Switching",
      desc: "Stay entirely immersed in your essays, documents, and night-reading materials."
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
          <line x1="16" y1="8" x2="9.5" y2="14.5" />
        </svg>
      ),
      title: "Feather Lightweight",
      desc: "Written in pure vanilla JS. Zero background bloat to keep your browser fast."
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <circle cx="12" cy="11" r="2.5" fill="currentColor" fillOpacity="0.1" />
        </svg>
      ),
      title: "Privacy Friendly",
      desc: "Local-first processing. No tracking, no unnecessary external API telemetry."
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      ),
      title: "Universal Support",
      desc: "Works seamlessly across all modern websites and articles, adapting to any layout."
    },
    {
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
          <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M10 16h4" />
        </svg>
      ),
      title: "Keyboard Native",
      desc: "Navigate entirely without a mouse. Built from the ground up for power users."
    }
  ];

  return (
    <section id="features" className="py-32 relative z-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-okine text-2xl md:text-4xl font-bold tracking-tight text-slate-800 mb-4 uppercase">Understated depth.</h2>
          <p className="text-slate-500 font-light">Every detail is built to respect your attention.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white/40 hover:bg-white/90 backdrop-blur-md border border-slate-200/50 hover:border-[#1C7C54]/30 p-8 rounded-[2rem] flex flex-col items-start shadow-sm hover:shadow-xl hover:shadow-[#1C7C54]/5 transition-all duration-300 group cursor-default"
            >
              <div className="p-3.5 mb-6 rounded-2xl bg-white border border-slate-100 shadow-sm shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 text-slate-400 group-hover:text-[#1C7C54] group-hover:bg-[#1C7C54]/5">
                {f.icon}
              </div>
              <div>
                <h3 className="text-[17px] font-semibold text-slate-800 mb-2 group-hover:text-[#1C7C54] transition-colors">{f.title}</h3>
                <p className="text-[14px] text-slate-500 leading-relaxed font-light">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Installation Steps ---
const Installation = () => {
  const steps = [
    {
      icon: (
        <svg className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeOpacity="0.5" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      ),
      title: "Download ZIP",
      desc: "Get the official archive from above."
    },
    {
      icon: (
        <svg className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
          <path d="M2 10h20" strokeOpacity="0.5" />
        </svg>
      ),
      title: "Extract Folder",
      desc: "Unzip the files to a safe, permanent directory."
    },
    {
      icon: (
        <svg className="w-4 h-4 text-purple-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" strokeOpacity="0.5" />
          <circle cx="6" cy="6" r="0.75" fill="currentColor" />
          <circle cx="9" cy="6" r="0.75" fill="currentColor" />
          <circle cx="12" cy="6" r="0.75" fill="currentColor" />
        </svg>
      ),
      title: "Open Extensions",
      desc: "Navigate to chrome://extensions in your browser."
    },
    {
      icon: (
        <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="20" height="12" rx="6" strokeOpacity="0.5" />
          <circle cx="16" cy="12" r="3" fill="currentColor" />
        </svg>
      ),
      title: "Enable Dev Mode",
      desc: "Toggle 'Developer mode' in the top right corner."
    },
    {
      icon: (
        <svg className="w-4 h-4 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c-1.1 0-2-.9-2-2v-2H8c-1.1 0-2-.9-2-2v-2H4c-1.1 0-2-.9-2-2s.9-2 2-2h2V8c0-1.1.9-2 2-2h2V4c0-1.1.9-2 2-2s2 .9 2 2v2h2c1.1 0 2 .9 2 2v2h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2v2c0 1.1-.9 2-2 2h-2v2c0 1.1-.9 2-2 2z" />
        </svg>
      ),
      title: "Load Unpacked",
      desc: "Click 'Load unpacked' and select the extracted folder."
    }
  ];

  return (
    <section id="installation" className="py-32 relative z-10 px-6 border-t border-slate-200/60 bg-gradient-to-b from-transparent to-slate-50/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-okine text-2xl md:text-4xl font-bold tracking-tight text-slate-800 mb-4 uppercase">Simple Setup</h2>
          <p className="text-slate-500 font-light">Takes less than a minute to install.</p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200 hidden md:block"></div>

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex items-start gap-6 md:gap-12 relative"
              >
                <div className="hidden md:flex relative z-10 w-16 h-16 rounded-2xl glass-card items-center justify-center border-slate-200/50 text-slate-600 shrink-0">
                  {step.icon}
                </div>

                <div className="glass-panel p-6 rounded-2xl flex-1 border-slate-200/40 relative group hover:border-emerald-300/50 transition-colors">
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-px bg-slate-200 hidden md:block group-hover:bg-emerald-500 transition-colors"></div>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-xs font-mono text-emerald-700 bg-emerald-500/10 px-2 py-1 rounded">0{idx + 1}</span>
                    <h3 className="text-lg font-medium text-slate-800">{step.title}</h3>
                  </div>
                  <p className="text-slate-600 font-light pl-11">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Modal for Privacy and Terms ---
const LegalModal = ({ isOpen, onClose, tab }) => {
  if (!isOpen) return null;

  const title = tab === 'privacy' ? 'Privacy Policy' : 'Terms of Service';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl border border-emerald-500/10 shadow-2xl p-8 max-h-[85vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <h2 className="font-okine text-2xl font-bold text-slate-800 uppercase mb-6 tracking-wide">{title}</h2>

          <div className="text-slate-600 font-light leading-relaxed space-y-6 text-sm">
            {tab === 'privacy' ? (
              <>
                <p>
                  At <strong className="font-medium text-slate-800">Hover Dictionary</strong>, we hold user privacy as our absolute highest priority. Our philosophy is simple: what is yours remains entirely yours.
                </p>
                <div className="space-y-4">
                  <h3 className="font-semibold text-slate-800 text-base">1. Local-First Processing</h3>
                  <p>
                    All text processing, dictionary lookups, and word recognition occur 100% locally in your browser memory. Your text data never leaves your device.
                  </p>

                  <h3 className="font-semibold text-slate-800 text-base">2. Zero Telemetry & Tracking</h3>
                  <p>
                    We do not use any analytics services, trackers, error-reporting telemetries, or cookies. We have absolutely no database tracking your word searches, essays, or reading sessions.
                  </p>

                  <h3 className="font-semibold text-slate-800 text-base">3. No Monetization</h3>
                  <p>
                    We do not gather, store, analyze, package, or sell any information. The extension runs in complete isolation, requiring only standard offline browser extension capabilities.
                  </p>
                </div>
              </>
            ) : (
              <>
                <p>
                  Welcome to <strong className="font-medium text-slate-800">Hover Dictionary</strong>. By using this browser extension, you agree to the following simple terms:
                </p>
                <div className="space-y-4">
                  <h3 className="font-semibold text-slate-800 text-base">1. License of Use</h3>
                  <p>
                    Hover Dictionary is open-source and free to use for personal, academic, or professional reading. You may download, use, and install it on as many browsers as you wish.
                  </p>

                  <h3 className="font-semibold text-slate-800 text-base">2. Disclaimer of Warranty</h3>
                  <p>
                    The software is provided "as is", without warranty of any kind, express or implied. In no event shall the authors or copyright holders be liable for any claim, damages, or other liability.
                  </p>

                  <h3 className="font-semibold text-slate-800 text-base">3. Open Source Attribution</h3>
                  <p>
                    This is a personal brand project built and maintained by <strong className="font-medium text-slate-800">nisxzn</strong>. You are encouraged to review, share, and improve the extension code, while maintaining proper attribution.
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm transition-colors cursor-pointer"
            >
              I Understand
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// --- Footer ---
const Footer = ({ onOpenPrivacy, onOpenTerms }) => {
  return (
    <footer className="py-24 relative z-10 border-t border-slate-200/60 bg-[#DEF4C6]/25 text-slate-600">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <a href="#" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
              <span className="text-lg font-bold tracking-wider text-slate-800 uppercase font-okine">Hover Dictionary</span>
            </a>
            <p className="text-slate-500 font-light text-sm max-w-sm leading-relaxed">
              An elegant browser extension designed to help you understand words instantly, stay focused, and maintain your reading flow. Made for daily deep-reading routines.
            </p>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
              <span>Designed with love by</span>
              <a
                href="https://nisxzn.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-emerald-700 transition-colors font-medium underline decoration-slate-300 underline-offset-4"
              >
                Nisxzn
              </a>
            </div>
          </div>

          {/* Column 2: Legal & Support */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Privacy & Legal</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <button
                  onClick={onOpenPrivacy}
                  className="hover:text-[#1C7C54] transition-colors text-left w-full cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenTerms}
                  className="hover:text-[#1C7C54] transition-colors text-left w-full cursor-pointer"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>


          {/* Column 3: Resources */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Resources</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a href="https://github.com/Nisxzn/hover-2-know/archive/refs/heads/main.zip" download className="hover:text-emerald-700 transition-colors">
                  Download Extension
                </a>
              </li>
              <li>
                <a href="#installation" className="hover:text-emerald-700 transition-colors">
                  Installation Guide
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-emerald-700 transition-colors">
                  Features
                </a>
              </li>
            </ul>
          </div>


          {/* Column 4: Connect */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Connect</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a href="https://github.com/nisxzn" target="_blank" rel="noopener noreferrer" className="hover:text-[#1C7C54] transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/nithishparameswaran" target="_blank" rel="noopener noreferrer" className="hover:text-[#1C7C54] transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="mailto:nithishparameswaran2005@gmail.com" className="hover:text-[#1C7C54] transition-colors">
                  Email
                </a>
              </li>
              <li>
                <a href="https://instagram.com/_nisxzn_" target="_blank" rel="noopener noreferrer" className="hover:text-[#1C7C54] transition-colors">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-200 w-full mb-8"></div>

        {/* Bottom Area */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Hover Dictionary. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            <span>Crafted by</span>
            <a
              href="https://nisxzn.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-emerald-700 transition-colors font-medium"
            >
              Nisxzn
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

function App() {
  const [hoveredWord, setHoveredWord] = useState(null);
  const [modalOpen, setModalOpen] = useState(null); // 'privacy', 'terms', or null

  const words = [
    { text: "During deep sessions of focused reading, " },
    { text: "precision", dict: { phonetic: "/prəˈsiZHən/", pos: "noun", def: "The quality, condition, or fact of being exact, accurate, and highly defined." } },
    { text: " helps us capture subtle nuances. The " },
    { text: "luminous", dict: { phonetic: "/ˈlo͞omənəs/", pos: "adjective", def: "Full of light; exceptionally clear and easily understood." } },
    { text: " nature of well-chosen prose creates a deep " },
    { text: "resonance", dict: { phonetic: "/ˈrezənəns/", pos: "noun", def: "The power to evoke enduring images, memories, or deep comprehension." } },
    { text: " that stays with us long after." }
  ];

  return (
    <div className="selection:bg-emerald-200 selection:text-emerald-955 font-sans">
      <BackgroundAmbient />
      <Navbar />
      <Hero />
      <MockupSection words={words} hoveredWord={hoveredWord} setHoveredWord={setHoveredWord} />
      <Features />
      <Installation />
      <Footer onOpenPrivacy={() => setModalOpen('privacy')} onOpenTerms={() => setModalOpen('terms')} />
      <LegalModal isOpen={modalOpen !== null} onClose={() => setModalOpen(null)} tab={modalOpen} />
    </div>
  );
}

export default App;
