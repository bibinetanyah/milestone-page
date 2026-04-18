import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { cn } from './lib/utils';
import { ROADMAP_DATA, TIMELINE_ITEMS } from './constants';

const Spline = lazy(() => import('@splinetool/react-spline'));

const StarBackground = () => (
  <div className="fixed inset-0 z-0 bg-black overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,20,30,1)_0%,rgba(0,0,0,1)_100%)]" />
    <div 
      className="absolute inset-0 opacity-30" 
      style={{
        backgroundImage: 'radial-gradient(1px 1px at 20px 30px, white, transparent), radial-gradient(1px 1px at 40px 70px, white, transparent), radial-gradient(2px 2px at 50px 160px, white, transparent), radial-gradient(1px 1px at 80px 120px, white, transparent), radial-gradient(1px 1px at 110px 10px, white, transparent), radial-gradient(1px 1px at 150px 150px, white, transparent)',
        backgroundSize: '200px 200px'
      }}
    />
  </div>
);

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState('mission');
  
  // Use scroll for horizontal mapping
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate horizontal translation
  // 5 sections (100vw each) = 500vw total width.
  // To show the last section, we need to shift by -400vw.
  // -400vw is -80% of 500vw.
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-80%']); 
  const springX = useSpring(x, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Update active section based on scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (progress) => {
      const index = Math.min(
        Math.floor(progress * TIMELINE_ITEMS.length),
        TIMELINE_ITEMS.length - 1
      );
      if (TIMELINE_ITEMS[index] && TIMELINE_ITEMS[index].id !== activeSection) {
        setActiveSection(TIMELINE_ITEMS[index].id);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, activeSection]);

  // Support for horizontal wheel scroll
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        window.scrollBy({
          top: e.deltaX,
          behavior: 'auto'
        });
      }
    };
    window.addEventListener('wheel', handleWheel);
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  const scrollToSection = (id: string) => {
    const sectionIndex = TIMELINE_ITEMS.findIndex(t => t.id === id);
    if (sectionIndex === -1) return;
    
    // Calculate the exact progress point for the section
    // For 5 sections, indices are 0, 1, 2, 3, 4.
    // Progress is [0, 1].
    const targetProgress = sectionIndex / (TIMELINE_ITEMS.length - 1);
    const scrollHeight = containerRef.current?.scrollHeight || window.innerHeight * 6;
    const scrollMax = scrollHeight - window.innerHeight;
    
    window.scrollTo({
      top: targetProgress * scrollMax,
      behavior: 'smooth'
    });
  };

  return (
    <div className="relative bg-black min-h-screen font-sans selection:bg-neon-blue selection:text-black">
      <StarBackground />

      {/* Floating Mascot - Spline */}
      <div className="fixed left-0 top-0 w-full md:w-1/2 h-full z-20 pointer-events-none flex items-center justify-center">
        <div className="w-full h-screen relative">
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center">
              <div className="relative w-48 h-48">
                <div className="absolute inset-0 border-2 border-neon-blue/20 rounded-full animate-pulse" />
                <div className="absolute inset-2 border border-neon-blue/40 rounded-full animate-ping" />
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-neon-blue tracking-widest uppercase">
                  Synchronizing...
                </div>
              </div>
            </div>
          }>
            <Spline 
              scene="https://prod.spline.design/cqh6RVZVk9lvJNZk/scene.splinecode"
              className="w-full h-full"
            />
          </Suspense>
        </div>
      </div>

      {/* Navigation Layer */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <AnimatePresence mode="wait">
          {activeSection !== 'dock' ? (
            <motion.nav 
              key="timeline"
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="flex justify-center py-10 pointer-events-auto"
            >
              <div className="flex items-center gap-6 md:gap-12 lg:gap-16">
                {TIMELINE_ITEMS.map((item) => (
                  <button 
                    key={item.id} 
                    className="flex flex-col items-center gap-2 group cursor-pointer border-none bg-transparent outline-none transition-transform hover:scale-105"
                    onClick={() => scrollToSection(item.id)}
                  >
                    <div className="relative">
                      <div className={cn(
                        "w-2 h-2 rounded-full border border-white/30 transition-all duration-500",
                        activeSection === item.id ? "bg-white border-white scale-125 shadow-[0_0_10px_#fff]" : "bg-transparent group-hover:border-white/80"
                      )} />
                      {activeSection === item.id && (
                        <motion.div 
                          layoutId="timeline-glow"
                          className="absolute inset-0 bg-neon-blue blur-md rounded-full -z-10"
                        />
                      )}
                    </div>
                    <span className={cn(
                      "text-[9px] font-bold tracking-[0.2em] transition-all duration-300",
                      activeSection === item.id ? "text-white opacity-100" : "text-white/30 opacity-60 group-hover:opacity-100"
                    )}>
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.nav>
          ) : (
            <motion.nav 
              key="main-nav"
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="flex justify-center py-6 px-4 pointer-events-auto"
            >
              <div className="flex items-center gap-4 md:gap-8 lg:gap-12 bg-black/60 border border-white/10 px-8 py-3 backdrop-blur-xl rounded-full max-w-full overflow-x-auto">
                <span className="font-display text-2xl md:text-3xl mr-4 tracking-tighter text-white shrink-0">FYBE</span>
                <div className="hidden md:flex items-center gap-8">
                  {ROADMAP_DATA.find(r => r.id === 'dock')?.navLinks?.map((link) => (
                    <span key={link} className="text-[10px] font-bold tracking-[0.2em] text-white/50 cursor-pointer hover:text-white transition-colors shrink-0">{link}</span>
                  ))}
                </div>
                <button className="bg-white/5 border border-white/20 px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] hover:bg-white/10 transition-all text-white shrink-0">LAUNCH APP</button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Scroller Container */}
      <main ref={containerRef} className="relative h-[600vh]"> {/* vertical height determines scroll duration */}
        <div className="sticky top-0 h-screen overflow-hidden">
          {/* Horizontal Content */}
          <motion.div style={{ x: springX }} className="flex h-full w-[500vw]">
            {ROADMAP_DATA.map((section) => (
              <section 
                key={section.id}
                className="w-screen h-full flex flex-col justify-center px-8 md:px-24 lg:px-48 relative"
              >
                {/* Content Alignment: Right side to allow mascot on left */}
                <div className="max-w-4xl ml-auto w-full md:w-[60%] pt-20 md:pt-32">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {section.label && (
                      <span className="text-neon-blue font-mono text-xs tracking-[0.4em] font-bold mb-6 block uppercase opacity-90">
                        {section.label}
                      </span>
                    )}
                    
                    <h2 className={cn(
                      "font-display leading-[0.85] mb-10 text-white uppercase tracking-tighter",
                      section.isHero ? "text-7xl md:text-[8rem] lg:text-[11rem]" : "text-6xl md:text-8xl lg:text-9xl",
                      section.isEnd && "text-center md:text-left"
                    )}>
                      {section.title}
                    </h2>

                    {section.subtitle && (
                      <p className="text-lg md:text-2xl font-sans text-white/90 max-w-2xl mb-10 leading-relaxed font-light tracking-wide">
                        {section.subtitle}
                      </p>
                    )}

                    {section.description && (
                      <p className="text-sm md:text-base text-white/50 max-w-xl leading-relaxed font-sans tracking-wide">
                        {section.description}
                      </p>
                    )}

                    {section.features && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mt-6">
                        {section.features.map((feature, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-4 group">
                            <motion.div 
                              animate={{ 
                                scale: [1, 1.4, 1], 
                                opacity: [0.6, 1, 0.6],
                                boxShadow: ["0 0 5px #fff", "0 0 15px #fff", "0 0 5px #fff"] 
                              }}
                              transition={{ duration: 4, repeat: Infinity, delay: fIdx * 0.3 }}
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-white relative" 
                            >
                              <div className="absolute inset-0 bg-white blur-[2px] rounded-full" />
                            </motion.div>
                            <span className="text-sm md:text-base text-white/80 font-sans tracking-wide group-hover:text-white transition-colors">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.additionalFeatures && (
                      <div className="mt-12 pt-8 border-t border-white/10">
                        <h3 className="text-[10px] font-bold tracking-[0.4em] uppercase mb-8 text-white/40">Enhanced Capabilities</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {section.additionalFeatures.map((feat, fIdx) => (
                            <div key={fIdx} className="flex flex-col gap-2">
                              <div className="w-8 h-[1px] bg-neon-blue/40" />
                              <span className="text-xs text-white/60 font-sans tracking-widest uppercase">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {section.isEnd && (
                      <div className="flex justify-center md:justify-start mt-12">
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="px-14 py-4 border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all font-sans tracking-[0.5em] text-xs md:text-sm relative group overflow-hidden uppercase font-black"
                        >
                          <span className="relative z-10">{section.buttonLabel}</span>
                          <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                          <div className="absolute -inset-0 border border-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Vertical labels or decorative elements */}
                <div className="absolute bottom-12 right-12 font-mono text-[9px] text-white/10 tracking-[0.8em] uppercase [writing-mode:vertical-rl] select-none">
                  F-ROADMAP // V1.0.2 // QUANTUM PROTOCOL
                </div>
              </section>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Global Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[100]">
        {/* Subtle Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
        
        {/* Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        
        {/* Vertical Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100px_100%] opacity-20" />
      </div>

      <style>{`
        ::-webkit-scrollbar {
          width: 0px;
          display: none;
        }
        body {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
      `}</style>
    </div>
  );
}
