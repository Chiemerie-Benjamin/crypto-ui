import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TokensScene from '@/components/3d/TokensScene';

const tokens = [
  { 
    name: 'Bitcoin', 
    symbol: 'BTC', 
    price: 67234.50, 
    change: 2.45, 
    volume: '24.5B',
    marketCap: '1.32T',
    color: '#F7931A',
  },
  { 
    name: 'Ethereum', 
    symbol: 'ETH', 
    price: 3456.78, 
    change: -1.23, 
    volume: '12.3B',
    marketCap: '415B',
    color: '#627EEA',
  },
  { 
    name: 'Solana', 
    symbol: 'SOL', 
    price: 178.90, 
    change: 5.67, 
    volume: '4.2B',
    marketCap: '78B',
    color: '#00FFA3',
  },
  { 
    name: 'Avalanche', 
    symbol: 'AVAX', 
    price: 42.15, 
    change: 3.21, 
    volume: '890M',
    marketCap: '16B',
    color: '#E84142',
  },
  { 
    name: 'Polygon', 
    symbol: 'MATIC', 
    price: 0.89, 
    change: -0.45, 
    volume: '456M',
    marketCap: '8.2B',
    color: '#8247E5',
  },
];

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const startTime = Date.now();

      const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(start + (end - start) * easeProgress);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      animate();
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {prefix}{displayValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}{suffix}
    </span>
  );
}

function TokenRow({ token, index }: { token: typeof tokens[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50, rotateY: -10 }}
      animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, type: 'spring', stiffness: 100 }}
      whileHover={{ 
        scale: 1.02, 
        x: 10,
        boxShadow: '0 0 30px hsl(var(--primary) / 0.2)',
      }}
      className="glass-card p-4 md:p-6 mb-4 cursor-pointer transition-all duration-300 hover:border-primary/50 relative overflow-hidden group"
    >
      {/* Animated gradient line */}
      <motion.div 
        className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary"
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
      />
      
      <div className="flex items-center justify-between">
        {/* Token Info */}
        <div className="flex items-center gap-4">
          <motion.div 
            className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold relative"
            style={{ backgroundColor: token.color + '20', color: token.color }}
            whileHover={{ scale: 1.1, rotate: 10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            {token.symbol.charAt(0)}
            <div 
              className="absolute inset-0 rounded-xl blur-lg opacity-50"
              style={{ backgroundColor: token.color }}
            />
          </motion.div>
          <div>
            <h3 className="font-display font-bold text-lg">{token.name}</h3>
            <span className="text-muted-foreground">{token.symbol}</span>
          </div>
        </div>

        {/* Price */}
        <div className="hidden sm:block text-right">
          <div className="font-display font-bold text-lg">
            $<AnimatedNumber value={token.price} />
          </div>
          <motion.div 
            className={`flex items-center gap-1 text-sm ${token.change >= 0 ? 'text-green-500' : 'text-red-500'}`}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {token.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {Math.abs(token.change)}%
          </motion.div>
        </div>

        {/* Volume */}
        <div className="hidden md:block text-right">
          <div className="text-muted-foreground text-sm">24h Volume</div>
          <div className="font-semibold">${token.volume}</div>
        </div>

        {/* Market Cap */}
        <div className="hidden lg:block text-right">
          <div className="text-muted-foreground text-sm">Market Cap</div>
          <div className="font-semibold">${token.marketCap}</div>
        </div>

        {/* Trade Button */}
        <Button variant="glass" size="sm" className="group/btn">
          <Sparkles className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
          Trade
          <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </Button>
      </div>
    </motion.div>
  );
}

export default function TokensSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="tokens" className="py-24 md:py-32 relative overflow-hidden">
      {/* 3D Background */}
      <TokensScene />
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-sm font-medium mb-6"
          >
            Live Markets
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Top <span className="gradient-text glow-text">Tokens</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Track real-time prices and trade the most popular cryptocurrencies 
            with the lowest fees in the market.
          </motion.p>
        </motion.div>

        {/* Token List */}
        <div className="max-w-4xl mx-auto">
          {tokens.map((token, index) => (
            <TokenRow key={token.symbol} token={token} index={index} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-10"
        >
          <Button variant="outline" size="lg" className="group">
            View All Markets
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
