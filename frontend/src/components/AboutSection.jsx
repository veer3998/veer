import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Eye, Cpu } from 'lucide-react';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const cards = [
    {
      icon: <Cpu size={28} strokeWidth={1.5} />,
      title: 'Who We Are',
      description: 'FOSCC Capital & Research is a quantitative trading firm specializing in algorithmic strategies across diverse financial instruments. Our team combines deep market expertise with cutting-edge technology.',
    },
    {
      icon: <Target size={28} strokeWidth={1.5} />,
      title: 'Our Mission',
      description: 'To achieve consistent, risk-managed returns through systematic trading approaches. We leverage technology and data science to make disciplined, emotion-free investment decisions.',
    },
    {
      icon: <Eye size={28} strokeWidth={1.5} />,
      title: 'Our Vision',
      description: 'To become a leading systematic trading firm recognized for innovation, transparency, and sustainable performance in global financial markets.',
    },
  ];

  return (
    <section 
      id="about" 
      className="py-24 md:py-32 relative"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[#00E599] uppercase tracking-widest text-sm font-medium">About Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] text-white mt-4 max-w-3xl">
            Building the Future of{' '}
            <span className="gradient-text">Systematic Trading</span>
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass rounded-xl p-8 card-hover group"
            >
              <div className="expertise-icon text-[#00E599] group-hover:neon-glow transition-all duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold font-['Outfit'] text-white mb-4">
                {card.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 glass rounded-xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-['Outfit'] text-white mb-6">
                Data-Driven Decision Making
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We research across all financial instruments—equities, futures, options, 
                cryptocurrencies, and commodities. Our approach involves developing data-driven 
                trading strategies, performing extensive backtesting, refining them with advanced 
                risk management techniques, and deploying them in live markets.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our quantitative models are continuously optimized based on market conditions, 
                ensuring adaptability while maintaining strict risk parameters.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '1M+', label: 'Data Points Analyzed Daily' },
                { value: '15+', label: 'Trading Instruments' },
                { value: '<50ms', label: 'Execution Latency' },
                { value: '100%', label: 'Automated Execution' },
              ].map((stat, index) => (
                <div key={index} className="text-left">
                  <div className="text-2xl md:text-3xl font-bold font-['Outfit'] text-[#00E599]">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
