import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Layers, AlertTriangle, Lock } from 'lucide-react';

const RiskSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const riskPrinciples = [
    {
      icon: <Layers size={28} strokeWidth={1.5} />,
      title: 'Position Sizing',
      description: 'Dynamic position sizing based on volatility, ensuring no single trade can significantly impact overall portfolio.',
      metric: 'Max 2% risk per trade',
    },
    {
      icon: <AlertTriangle size={28} strokeWidth={1.5} />,
      title: 'Drawdown Control',
      description: 'Strict drawdown limits with automatic position reduction when predefined thresholds are approached.',
      metric: 'Auto-reduce at 10%',
    },
    {
      icon: <Shield size={28} strokeWidth={1.5} />,
      title: 'Capital Protection',
      description: 'Capital preservation is our primary focus. We prioritize avoiding significant losses over maximizing gains.',
      metric: 'Daily loss limits',
    },
    {
      icon: <Lock size={28} strokeWidth={1.5} />,
      title: 'Disciplined Approach',
      description: 'Emotion-free execution through automated systems, eliminating human bias and ensuring consistent rule application.',
      metric: '100% systematic',
    },
  ];

  return (
    <section 
      id="risk" 
      className="py-24 md:py-32 relative"
      data-testid="risk-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#00E599] uppercase tracking-widest text-sm font-medium">Risk Management</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] text-white mt-4 mb-6">
              Capital Protection{' '}
              <span className="gradient-text">First</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Risk management is not an afterthought—it's the foundation of our entire 
              trading philosophy. We believe that consistent, disciplined risk control is 
              the key to long-term success in financial markets.
            </p>
            
            <div className="glass rounded-xl p-6 inline-block">
              <p className="text-white font-['Outfit'] text-lg">
                "The goal of a successful trader is to make the best trades. 
                <span className="text-[#00E599]"> Money is secondary.</span>"
              </p>
              <p className="text-muted-foreground text-sm mt-2">— FOSCC Research Capital Philosophy</p>
            </div>
          </motion.div>

          {/* Risk Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {riskPrinciples.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="glass rounded-xl p-6 card-hover group"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#00E599]/10 text-[#00E599] mb-4 group-hover:neon-glow transition-all duration-300">
                  {principle.icon}
                </div>
                <h3 className="text-lg font-bold font-['Outfit'] text-white mb-2">
                  {principle.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {principle.description}
                </p>
                <div className="text-xs font-mono text-[#00E599] bg-[#00E599]/10 px-3 py-1.5 rounded-full inline-block">
                  {principle.metric}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RiskSection;
