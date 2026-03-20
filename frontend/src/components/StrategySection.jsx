import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Activity, Shuffle } from 'lucide-react';

const StrategySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Mock performance data for visualization
  const performanceData = [
    { month: 'Jan', value: 100, benchmark: 100 },
    { month: 'Feb', value: 103, benchmark: 101 },
    { month: 'Mar', value: 108, benchmark: 99 },
    { month: 'Apr', value: 106, benchmark: 102 },
    { month: 'May', value: 112, benchmark: 104 },
    { month: 'Jun', value: 118, benchmark: 103 },
    { month: 'Jul', value: 115, benchmark: 107 },
    { month: 'Aug', value: 122, benchmark: 108 },
    { month: 'Sep', value: 128, benchmark: 106 },
    { month: 'Oct', value: 125, benchmark: 110 },
    { month: 'Nov', value: 132, benchmark: 112 },
    { month: 'Dec', value: 138, benchmark: 114 },
  ];

  const drawdownData = [
    { month: 'Jan', drawdown: 0 },
    { month: 'Feb', drawdown: -2 },
    { month: 'Mar', drawdown: -1 },
    { month: 'Apr', drawdown: -4 },
    { month: 'May', drawdown: -2 },
    { month: 'Jun', drawdown: 0 },
    { month: 'Jul', drawdown: -3 },
    { month: 'Aug', drawdown: -1 },
    { month: 'Sep', drawdown: 0 },
    { month: 'Oct', drawdown: -2 },
    { month: 'Nov', drawdown: -1 },
    { month: 'Dec', drawdown: 0 },
  ];

  const strategies = [
    {
      icon: <TrendingUp size={24} strokeWidth={1.5} />,
      title: 'Trend Following',
      description: 'Systematic strategies that identify and capitalize on sustained directional moves across markets.',
    },
    {
      icon: <Activity size={24} strokeWidth={1.5} />,
      title: 'Mean Reversion',
      description: 'Statistical approaches that exploit price deviations from historical averages.',
    },
    {
      icon: <Shuffle size={24} strokeWidth={1.5} />,
      title: 'Statistical Arbitrage',
      description: 'Market-neutral strategies exploiting pricing inefficiencies between correlated instruments.',
    },
  ];

  return (
    <section 
      id="strategies" 
      className="py-24 md:py-32 relative bg-[#0A0A0A]"
      data-testid="strategy-section"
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
          <span className="text-[#00E599] uppercase tracking-widest text-sm font-medium">Strategy & Research</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] text-white mt-4 max-w-3xl">
            Quantitative Models{' '}
            <span className="gradient-text">Driving Performance</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Charts Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Performance Chart */}
            <div className="chart-container">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold font-['Outfit'] text-white">Strategy Performance (Hypothetical)</h3>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-1 bg-[#00E599] rounded" />
                    <span className="text-muted-foreground">Strategy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-1 bg-[#3B82F6] rounded" />
                    <span className="text-muted-foreground">Benchmark</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00E599" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00E599" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                  <YAxis stroke="#64748B" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0A0A0A', 
                      border: '1px solid #1E293B',
                      borderRadius: '8px',
                      color: '#F8FAFC'
                    }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#00E599" strokeWidth={2} fill="url(#colorValue)" />
                  <Line type="monotone" dataKey="benchmark" stroke="#3B82F6" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-xs text-muted-foreground mt-4 italic">
                *Hypothetical performance for illustration purposes only. Past performance is not indicative of future results.
              </p>
            </div>

            {/* Drawdown Chart */}
            <div className="chart-container">
              <h3 className="text-lg font-bold font-['Outfit'] text-white mb-4">Drawdown Analysis</h3>
              <ResponsiveContainer width="100%" height={150}>
                <AreaChart data={drawdownData}>
                  <defs>
                    <linearGradient id="colorDrawdown" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                  <YAxis stroke="#64748B" fontSize={12} tickFormatter={(value) => `${value}%`} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0A0A0A', 
                      border: '1px solid #1E293B',
                      borderRadius: '8px',
                      color: '#F8FAFC'
                    }}
                    formatter={(value) => [`${value}%`, 'Drawdown']}
                  />
                  <Area type="monotone" dataKey="drawdown" stroke="#EF4444" strokeWidth={2} fill="url(#colorDrawdown)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Strategy Types Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="glass rounded-xl p-8">
              <h3 className="text-xl font-bold font-['Outfit'] text-white mb-6">Strategy Types</h3>
              <div className="space-y-6">
                {strategies.map((strategy, index) => (
                  <div key={index} className="flex gap-4 group">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-[#00E599]/10 text-[#00E599] group-hover:neon-glow transition-all duration-300">
                      {strategy.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold font-['Outfit'] text-white mb-1">{strategy.title}</h4>
                      <p className="text-sm text-muted-foreground">{strategy.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Metrics */}
            <div className="glass rounded-xl p-8">
              <h3 className="text-xl font-bold font-['Outfit'] text-white mb-6">Key Metrics Focus</h3>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Sharpe Ratio', value: 'Target > 1.5' },
                  { label: 'Max Drawdown', value: 'Limit < 15%' },
                  { label: 'Win Rate', value: 'Avg. 55-65%' },
                  { label: 'Risk/Reward', value: 'Min 1:2' },
                ].map((metric, index) => (
                  <div key={index} className="text-left">
                    <div className="text-sm text-muted-foreground mb-1">{metric.label}</div>
                    <div className="text-lg font-bold font-['Outfit'] text-[#00E599]">{metric.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StrategySection;
