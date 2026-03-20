import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Cpu, Zap, Cloud, Database, Wifi } from 'lucide-react';

const TechnologySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const technologies = [
    {
      icon: <Code2 size={32} strokeWidth={1.5} />,
      title: 'Python-Based Systems',
      description: 'Core trading algorithms built with Python, leveraging libraries like NumPy, Pandas, and scikit-learn for data analysis.',
    },
    {
      icon: <Wifi size={32} strokeWidth={1.5} />,
      title: 'API Integrations',
      description: 'Direct connectivity to major exchanges via REST and WebSocket APIs for real-time data and order execution.',
    },
    {
      icon: <Cpu size={32} strokeWidth={1.5} />,
      title: 'AI-Driven Analytics',
      description: 'Machine learning models for pattern recognition, sentiment analysis, and predictive market intelligence.',
    },
    {
      icon: <Zap size={32} strokeWidth={1.5} />,
      title: 'Low-Latency Execution',
      description: 'Optimized infrastructure ensuring rapid order execution with minimal slippage and market impact.',
    },
    {
      icon: <Cloud size={32} strokeWidth={1.5} />,
      title: 'Cloud Infrastructure',
      description: 'Scalable cloud deployment for redundancy, disaster recovery, and global market access.',
    },
    {
      icon: <Database size={32} strokeWidth={1.5} />,
      title: 'Big Data Processing',
      description: 'Real-time processing of massive market data streams for signal generation and risk monitoring.',
    },
  ];

  return (
    <section 
      id="technology" 
      className="py-24 md:py-32 relative bg-[#0A0A0A]"
      data-testid="technology-section"
    >
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00E599] uppercase tracking-widest text-sm font-medium">Technology Stack</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] text-white mt-4 max-w-3xl mx-auto">
            Powered by{' '}
            <span className="gradient-text">Advanced Technology</span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg">
            Our trading infrastructure combines cutting-edge technology with robust 
            engineering practices to ensure reliability and performance.
          </p>
        </motion.div>

        {/* Technology Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-xl p-8 card-hover group"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#3B82F6]/10 text-[#3B82F6] mb-6 group-hover:neon-glow-blue transition-all duration-300">
                {tech.icon}
              </div>
              <h3 className="text-xl font-bold font-['Outfit'] text-white mb-3">
                {tech.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 glass rounded-xl p-8 md:p-12"
        >
          <h3 className="text-xl font-bold font-['Outfit'] text-white mb-8 text-center">Core Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Python', 'NumPy', 'Pandas', 'TensorFlow', 'PostgreSQL', 
              'Redis', 'Docker', 'Kubernetes', 'AWS', 'REST APIs', 
              'WebSockets', 'Git'
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-muted-foreground hover:text-white hover:border-[#00E599]/50 transition-all duration-300 cursor-default"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologySection;
