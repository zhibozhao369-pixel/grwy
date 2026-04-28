import { motion } from 'motion/react';
import { ExternalLink, Hash } from 'lucide-react';

const works = [
  {
    id: 1,
    title: '赛博冲刺 2077/CYBER_DASH',
    category: '系统设计/SYSTEMS_DESIGN',
    image: 'https://images.unsplash.com/photo-1614850523296-e8c041de2466?q=80&w=1200&auto=format&fit=crop',
    tags: ['GSAP', 'WEBGL', 'REACT'],
    size: 'tall',
  },
  {
    id: 2,
    title: '神经枢纽 V2/NEURAL_LINK',
    category: '界面架构/INTERFACE_ARCH',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop',
    tags: ['THREE.js', 'NEXT.js'],
    size: 'wide',
  },
  {
    id: 3,
    title: '量子账本/QUANTUM_LEDGER',
    category: '数据可视化/DATA_VISUAL',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    tags: ['D3.js', 'SCSS'],
    size: 'small',
  },
  {
    id: 4,
    title: '轨道打击/ORBITAL_STRIKE',
    category: '动态图形/MOTION_GRAPHICS',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    tags: ['AE', 'C4D'],
    size: 'medium',
  },
];

export default function SelectedWorks() {
  return (
    <section id="works" className="py-32 px-10 md:px-20 bg-primary-black relative">
       <div className="max-w-7xl mx-auto">
        <div className="flex flex-col mb-20">
          <span className="font-mono text-cyber-cyan text-xs tracking-widest mb-4 block uppercase tracking-[0.5em] font-chinese font-bold">
            [ 近期归档/RECENT_ARCHIVE ]
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black font-chinese">
            精选作品/<span className="text-stroke-cyan text-transparent uppercase">Selected_Artifacts</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[300px] gap-6">
          {works.map((work, idx) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden group tech-border flex flex-col
                ${work.size === 'tall' ? 'md:col-span-4 md:row-span-2' : ''}
                ${work.size === 'wide' ? 'md:col-span-8 md:row-span-1' : ''}
                ${work.size === 'small' ? 'md:col-span-4 md:row-span-1' : ''}
                ${work.size === 'medium' ? 'md:col-span-5 md:row-span-1' : ''}
              `}
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${work.image})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-black via-primary-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Tag Badges */}
              <div className="absolute top-6 left-6 flex gap-2">
                {work.tags.map(tag => (
                   <span key={tag} className="px-2 py-1 bg-primary-black/80 backdrop-blur-md border border-white/10 font-mono text-[8px] tracking-widest text-pure-white">
                      {tag}
                   </span>
                ))}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-2">
                  <Hash size={12} className="text-cyber-cyan" />
                  <span className="font-mono text-[9px] tracking-widest text-text-gray font-chinese font-bold">{work.category}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-display font-black mb-4 group-hover:text-glow transition-all font-chinese">
                  {work.title}
                </h3>
                
                <div className="h-[1px] w-0 group-hover:w-full bg-cyber-cyan transition-all duration-500 mb-4" />
                
                <button className="flex items-center gap-2 text-[10px] font-mono tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-700 font-chinese font-bold">
                  解密数据/DECRYPT_DATA <ExternalLink size={12} />
                </button>
              </div>

              {/* Tech Corner Decorator */}
              <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="h-[1px] w-full bg-cyber-cyan absolute bottom-2 right-2 rotate-45" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
            <button className="tech-border group px-12 py-5 font-display font-bold text-sm tracking-[0.3em] overflow-hidden relative transition-all hover:bg-cyber-cyan hover:text-primary-black hover:shadow-cyan font-chinese">
               <span className="relative z-10">查看完整数据库/VIEW_FULL_DATABASE</span>
            </button>
        </div>
      </div>
    </section>
  );
}
