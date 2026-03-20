import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  BarChart3, 
  LineChart, 
  PieChart, 
  Bitcoin, 
  Gem 
} from 'lucide-react';

const ExpertiseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const expertiseAreas = [
    {
      icon: <BarChart3 size={32} strokeWidth={1.5} />,
      title: 'Futures Trading',
      description: 'Systematic strategies for index and commodity futures with precise entry/exit timing and position management.',
      color: '#00E599',
    },
    {
      icon: <LineChart size={32} strokeWidth={1.5} />,
      title: 'Stock Market',
      description: 'Quantitative equity strategies including momentum, value, and statistical arbitrage approaches.',
      color: '#3B82F6',
    },
    {
      icon: <PieChart size={32} strokeWidth={1.5} />,
      title: 'Options Strategies',
      description: 'Volatility-based options trading including spreads, straddles, and delta-neutral strategies.',
      color: '#10B981',
    },
    {
      icon: <Bitcoin size={32} strokeWidth={1.5} />,
      title: 'Cryptocurrency',
      description: 'Algorithm-driven crypto trading across major exchanges with 24/7 market participation.',
      color: '#F59E0B',
    },
    {
      icon: <Gem size={32} strokeWidth={1.5} />,
      title: 'Commodities',
      description: 'Multi-asset commodity strategies covering precious metals, energy, and agricultural products.',
      color: '#8B5CF6',
    },
  ];

  return (
    <section 
      id="expertise" 
      className="py-24 md:py-32 relative bg-[#0A0A0A]"
      data-testid="expertise-section"
    >
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[#00E599] uppercase tracking-widest text-sm font-medium">Our Expertise</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] text-white mt-4 max-w-3xl">
            Multi-Asset{' '}
            <span className="gradient-text">Trading Capabilities</span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-2xl text-lg">
            We deploy systematic strategies across diverse asset classes, adapting our 
            quantitative models to capture opportunities in various market conditions.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`glass rounded-xl p-8 card-hover group relative overflow-hidden ${
                index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Gradient overlay on hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 30% 30%, ${area.color}, transparent 70%)` }}
              />
              
              <div className="relative z-10">
                <div 
                  className="w-14 h-14 flex items-center justify-center rounded-xl mb-6 transition-all duration-300"
                  style={{ 
                    backgroundColor: `${area.color}15`,
                    color: area.color,
                  }}
                >
                  {area.icon}
                </div>
                
                <h3 className="text-xl font-bold font-['Outfit'] text-white mb-3">
                  {area.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {area.description}
                </p>

                {/* Decorative line */}
                <div 
                  className="h-1 w-12 rounded-full mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: area.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
