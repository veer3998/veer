import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Brain, Heart, TestTube, RefreshCw } from 'lucide-react';

const WhyUsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reasons = [
    {
      icon: <Brain size={24} strokeWidth={1.5} />,
      title: 'Data-Driven Decisions',
      description: 'Every trading decision is backed by rigorous quantitative analysis and statistical evidence.',
    },
    {
      icon: <Heart size={24} strokeWidth={1.5} />,
      title: 'No Emotional Trading',
      description: 'Automated execution eliminates fear and greed—the two biggest enemies of successful trading.',
    },
    {
      icon: <TestTube size={24} strokeWidth={1.5} />,
      title: 'Proven Backtesting',
      description: 'Strategies undergo extensive historical testing before any live deployment.',
    },
    {
      icon: <RefreshCw size={24} strokeWidth={1.5} />,
      title: 'Continuous Optimization',
      description: 'Models are regularly refined based on market feedback and performance metrics.',
    },
  ];

  return (
    <section 
      id="why-us" 
      className="py-24 md:py-32 relative"
      data-testid="whyus-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#00E599] uppercase tracking-widest text-sm font-medium">Why Choose Us</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] text-white mt-4 mb-6">
              The FOSCC Research Capital{' '}
              <span className="gradient-text">Advantage</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              We combine institutional-grade infrastructure with innovative quantitative 
              research to deliver systematic trading solutions that prioritize risk-adjusted returns.
            </p>
            
            {/* Checklist */}
            <div className="space-y-4">
              {[
                'Transparent methodology',
                'Institutional-grade infrastructure',
                'Dedicated research team',
                'Real-time risk monitoring',
                'Regular performance reporting',
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-[#00E599]/20 text-[#00E599]">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-white">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="glass rounded-xl p-6 card-hover group"
              >
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#00E599]/10 text-[#00E599] mb-4 group-hover:neon-glow transition-all duration-300">
                  {reason.icon}
                </div>
                <h3 className="text-lg font-bold font-['Outfit'] text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
