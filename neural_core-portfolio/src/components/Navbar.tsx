import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Cpu } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '索引/INDEX', href: '#home' },
    { name: '网络/NETWORK', href: '#competency' },
    { name: '归档/ARCHIVE', href: '#works' },
    { name: '指令/COMMAND', href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-[100] transition-all duration-500 py-6 px-10 md:px-20',
        isScrolled ? 'glass-morphism py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <Cpu className="text-cyber-cyan w-8 h-8 group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 bg-cyber-cyan/30 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-display font-black text-xl tracking-tighter group-hover:text-glow transition-all">
            NEURAL<span className="text-cyber-cyan">_CORE</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-xs tracking-widest text-text-gray hover:text-cyber-cyan hover:text-glow transition-all relative overflow-hidden group py-1"
            >
              <span className="font-chinese font-bold mr-1">{link.name.split('/')[0]}</span>
              <span className="opacity-50">{link.name.split('/')[1]}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyber-cyan transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button className="tech-border px-6 py-2 bg-transparent text-xs font-mono tracking-widest hover:bg-cyber-cyan/10 hover:shadow-cyan transition-all font-chinese font-bold">
            发起联络/INITIATE_CONTACT
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-pure-white hover:text-cyber-cyan transition-colors"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[150] bg-primary-black flex flex-col items-center justify-center space-y-8"
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-8 right-8 text-text-gray hover:text-cyber-cyan"
            >
              <X size={32} />
            </button>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-3xl hover:text-cyber-cyan transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
