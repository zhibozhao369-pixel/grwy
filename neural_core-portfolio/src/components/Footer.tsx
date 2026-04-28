import { Github, Twitter, Linkedin, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-black py-20 px-10 md:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col items-center md:items-start">
          <div className="font-display font-black text-2xl tracking-tighter mb-4">
            NEURAL<span className="text-cyber-cyan">_CORE</span>
          </div>
          <p className="font-mono text-[10px] text-text-gray tracking-widest uppercase font-chinese font-bold">
            为卓越的高性能视觉表现而设计。
          </p>
        </div>

        <div className="flex items-center gap-8">
          {[
            { Icon: Github, href: '#' },
            { Icon: Twitter, href: '#' },
            { Icon: Linkedin, href: '#' },
            { Icon: Terminal, href: '#' },
          ].map(({ Icon, href }, idx) => (
            <a
              key={idx}
              href={href}
              className="text-text-gray hover:text-cyber-cyan hover:text-glow transition-all p-2 border border-transparent hover:border-cyber-cyan/30 rounded-none bg-white/5"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <div className="text-center md:text-right font-chinese">
          <div className="font-mono text-[10px] text-text-gray tracking-widest mb-2 font-bold">
            © 2026 // 版权所有/ALL_RIGHTS_RESERVED
          </div>
          <div className="font-mono text-[10px] text-cyber-cyan tracking-widest animate-pulse font-bold">
            系统稳定 // 未检测到安全威胁/SYSTEM_STABLE
          </div>
        </div>
      </div>
    </footer>
  );
}
