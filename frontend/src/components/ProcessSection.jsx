import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Database, 
  FlaskConical, 
  TestTube2, 
  Shield, 
  Rocket 
} from 'lucide-react';

const ProcessSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const processSteps = [
    {
      step: '01',
      icon: <Database size={28} strokeWidth={1.5} />,
      title: 'Market Research & Data Collection',
      description: 'We gather and analyze vast amounts of market data, identifying patterns and opportunities across multiple timeframes and asset classes.',
    },
    {
      step: '02',
      icon: <FlaskConical size={28} strokeWidth={1.5} />,
      title: 'Strategy Development',
      description: 'Our quantitative analysts develop systematic trading strategies using statistical models, machine learning, and domain expertise.',
    },
    {
      step: '03',
      icon: <TestTube2 size={28} strokeWidth={1.5} />,
      title: 'Backtesting & Simulation',
      description: 'Rigorous historical testing and Monte Carlo simulations ensure strategy robustness across various market conditions.',
    },
    {
      step: '04',
      icon: <Shield size={28} strokeWidth={1.5} />,
      title: 'Risk Management Optimization',
      description: 'We fine-tune position sizing, drawdown limits, and correlation management to protect capital and ensure sustainable returns.',
    },
    {
      step: '05',
      icon: <Rocket size={28} strokeWidth={1.5} />,
      title: 'Live Deployment',
      description: 'Strategies are deployed with real-time monitoring, automated execution, and continuous performance evaluation.',
    },
  ];

  return (
    <section 
      id="process" 
      className="py-24 md:py-32 relative"
      data-testid="process-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#00E599] uppercase tracking-widest text-sm font-medium">Our Process</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] text-white mt-4 max-w-3xl mx-auto">
            From Research to{' '}
            <span className="gradient-text">Live Deployment</span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg">
            Our systematic approach ensures every strategy undergoes rigorous testing 
            before being deployed in live markets.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00E599]/30 to-transparent -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {processSteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Card */}
                <div className="glass rounded-xl p-6 card-hover group h-full relative overflow-hidden">
                  {/* Step number watermark */}
                  <span className="absolute -top-4 -right-2 text-6xl font-bold font-['Outfit'] text-[#00E599]/10 group-hover:text-[#00E599]/20 transition-colors">
                    {item.step}
                  </span>
                  
                  {/* Icon */}
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#00E599]/10 text-[#00E599] mb-4 relative z-10 group-hover:neon-glow transition-all duration-300">
                    {item.icon}
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-bold font-['Outfit'] text-white mb-3 relative z-10">
                    {item.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed relative z-10">
                    {item.description}
                  </p>
                </div>

                {/* Arrow connector for mobile/tablet */}
                {index < processSteps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4">
                    <div className="w-px h-8 bg-gradient-to-b from-[#00E599]/50 to-transparent" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
