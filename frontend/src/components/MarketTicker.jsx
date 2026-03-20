import { motion } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import { TrendingUp, TrendingDown } from 'lucide-react';

const tickerData = [
  { symbol: 'NIFTY 50', value: '24,867.45', change: '+1.24%', positive: true },
  { symbol: 'SENSEX', value: '81,456.78', change: '+0.98%', positive: true },
  { symbol: 'BANK NIFTY', value: '52,134.20', change: '-0.45%', positive: false },
  { symbol: 'BTC/USD', value: '94,523.00', change: '+2.15%', positive: true },
  { symbol: 'ETH/USD', value: '3,421.50', change: '+1.87%', positive: true },
  { symbol: 'GOLD', value: '2,658.40', change: '+0.32%', positive: true },
  { symbol: 'CRUDE OIL', value: '71.45', change: '-1.12%', positive: false },
  { symbol: 'EUR/USD', value: '1.0432', change: '+0.18%', positive: true },
];

const MarketTicker = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-black/60 backdrop-blur-sm border-b border-white/5 py-3"
      data-testid="market-ticker"
    >
      <Marquee gradient={false} speed={40} pauseOnHover={true}>
        {tickerData.map((item, index) => (
          <div key={index} className="ticker-item mx-8 flex items-center gap-3">
            <span className="text-muted-foreground font-medium">{item.symbol}</span>
            <span className="text-white font-semibold">{item.value}</span>
            <span className={`flex items-center gap-1 ${item.positive ? 'ticker-positive' : 'ticker-negative'}`}>
              {item.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {item.change}
            </span>
          </div>
        ))}
      </Marquee>
    </motion.div>
  );
};

export default MarketTicker;
