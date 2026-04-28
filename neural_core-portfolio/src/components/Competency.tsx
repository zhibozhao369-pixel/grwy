import { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'motion/react';
import { Database, Shield, Zap } from 'lucide-react';

const stats = [
  {
    id: '01',
    label: '从业年限/EXPERIENCE_YEARS',
    value: '05+',
    icon: Database,
    description: '专注于生成艺术与交互系统架构。',
  },
  {
    id: '02',
    label: '已完成节点/COMPLETED_NODES',
    value: '120',
    icon: Zap,
    description: '在全球范围内交付高性能的视觉解决方案。',
  },
  {
    id: '03',
    label: '系统无故障时间/SYSTEM_UPTIME',
    value: '99.9%',
    icon: Shield,
    description: '具有像素级精度的稳健前端工程。',
  },
];

export default function Competency() {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return (
    <section id="competency" className="py-32 px-10 md:px-20 bg-secondary-black relative overflow-hidden">
      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="font-mono text-cyber-cyan text-xs tracking-widest mb-4 block uppercase tracking-[0.5em] font-chinese font-bold">
              [ 核心胜任力/CORE_COMPETENCY ]
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight max-w-xl font-chinese">
              高级视觉<br />
              <span className="text-text-gray">智能/INTELLIGENCE</span>
            </h2>
          </div>
          <p className="font-sans text-text-gray max-w-md text-sm md:text-base border-l border-cyber-cyan/30 pl-6 leading-relaxed font-chinese">
             利用前沿技术将复杂数据解码为沉浸式数字叙事。为高性能优化，为未来而构建。
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              animate={controls}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: 'easeOut' }}
              className="tech-border group p-10 hover:bg-white/5 transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="relative">
                  <stat.icon className="text-cyber-cyan w-10 h-10 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-cyber-cyan/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="font-mono text-[10px] text-text-gray tracking-widest">{stat.id}</span>
              </div>
              
              <div className="mb-6">
                <span className="font-mono text-[10px] text-text-gray tracking-[0.3em] block mb-2">{stat.label}</span>
                <div className="font-display text-5xl font-black group-hover:text-cyber-cyan transition-colors">
                   {stat.value}
                </div>
              </div>

              <p className="font-sans text-xs text-text-gray leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
                {stat.description}
              </p>

              {/* Hover Line */}
              <div className="mt-8 h-[1px] w-0 group-hover:w-full bg-cyber-cyan transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
