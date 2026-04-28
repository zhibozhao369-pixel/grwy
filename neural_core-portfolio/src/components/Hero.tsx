import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ChevronRight, ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        delay: 0.5,
      });

      gsap.from(tagRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.8,
      });

      // Grid floating effect
      gsap.to(gridRef.current, {
        y: -20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-height-screen w-full flex items-center justify-center pt-20 overflow-hidden bg-primary-black"
      style={{ minHeight: '100vh' }}
    >
      {/* Background Grid */}
      <div 
        ref={gridRef}
        className="absolute inset-0 bg-grid opacity-20 pointer-events-none" 
        style={{ maskImage: 'radial-gradient(circle at center, black, transparent 80%)' }}
      />
      
      {/* Ambient Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-cyan/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 container-px max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Terminal Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100px' }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-[1px] bg-cyber-cyan mb-8"
        />

        {/* Occupation Typewriter Placeholder */}
        <div ref={tagRef} className="mb-6 flex items-center gap-2 font-mono text-xs tracking-[0.3em] text-cyber-cyan/80">
          <span className="text-glow animate-pulse">●</span>
          <span className="font-chinese font-bold">多媒体设计师 // 视觉叙事者</span>
        </div>

        {/* Main Title */}
        <h1 
          ref={titleRef}
          className="text-6xl md:text-8xl lg:text-9xl mb-10 leading-tight font-chinese font-black"
        >
          未来<br />
          <span className="text-stroke-cyan text-transparent">自适应</span><br />
          系统
        </h1>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-col md:flex-row items-center gap-8 mt-10"
        >
          <button className="group relative px-12 py-4 bg-cyber-cyan text-primary-black font-display font-bold text-sm tracking-widest overflow-hidden hover:shadow-cyan-lg transition-all active:scale-95 font-chinese">
            <span className="relative z-10 flex items-center gap-2">
              启动项目/LAUNCH_PROJECTS <ChevronRight size={18} />
            </span>
          </button>
          
          <button className="font-mono text-xs tracking-widest text-text-gray hover:text-pure-white transition-colors flex items-center gap-3 font-chinese font-bold">
            <span className="w-8 h-[1px] bg-text-gray group-hover:bg-pure-white transition-colors" />
            核心架构/CORE_ARCHITECTURE
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
           animate={{ y: [0, 10, 0] }}
           transition={{ duration: 2, repeat: Infinity }}
           className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-gray hidden md:flex"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase font-chinese font-bold">滚动/Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </div>

      {/* Decorative Text */}
      <div className="absolute left-10 bottom-10 font-mono text-[10px] text-text-gray/50 hidden lg:block vertical-rl rotate-180 tracking-[0.5em]">
        稳定协议_v4.2.0 // NEURAL_STATIC
      </div>
      <div className="absolute right-10 bottom-10 font-mono text-[10px] text-text-gray/50 hidden lg:block vertical-rl tracking-[0.5em]">
        X: 12.339281 // Y: 45.192837
      </div>
    </section>
  );
}
