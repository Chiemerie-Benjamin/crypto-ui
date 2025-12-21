import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Zap, Coins, Globe, Lock, BarChart3 } from 'lucide-react';
import FeaturesScene from '@/components/3d/FeaturesScene';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Execute trades in milliseconds with our optimized smart contracts and layer-2 solutions.',
    color: 'from-primary to-primary/50',
  },
  {
    icon: Shield,
    title: 'Battle Tested Security',
    description: 'Audited by leading security firms with $10M+ in bug bounties protecting your assets.',
    color: 'from-secondary to-secondary/50',
  },
  {
    icon: Coins,
    title: 'Deep Liquidity',
    description: 'Access billions in liquidity across 500+ token pairs with minimal slippage.',
    color: 'from-primary to-secondary',
  },
  {
    icon: Globe,
    title: 'Multi-Chain',
    description: 'Trade seamlessly across Ethereum, Polygon, Arbitrum, and more chains.',
    color: 'from-secondary to-primary',
  },
  {
    icon: Lock,
    title: 'Self Custody',
    description: 'Your keys, your crypto. Trade directly from your wallet with full control.',
    color: 'from-primary to-primary/50',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time charts, portfolio tracking, and AI-powered trading insights.',
    color: 'from-secondary to-secondary/50',
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, type: 'spring', stiffness: 100 }}
      whileHover={{ 
        y: -15, 
        scale: 1.03,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className="group relative perspective-1000"
    >
      <div className="glass-card p-6 md:p-8 h-full transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-[0_0_40px_hsl(var(--primary)/0.3)] relative overflow-hidden">
        {/* Animated background gradient */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        
        {/* Icon with glow effect */}
        <motion.div 
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 relative`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <feature.icon className="w-8 h-8 text-primary-foreground relative z-10" />
          <div className="absolute inset-0 rounded-2xl bg-inherit blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
        </motion.div>

        {/* Content */}
        <h3 className="font-display text-xl font-bold mb-3 text-foreground group-hover:gradient-text transition-all duration-300">
          {feature.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed relative z-10">
          {feature.description}
        </p>

        {/* Corner decoration */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full" />
      </div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className="py-24 md:py-32 relative overflow-hidden">
      {/* 3D Background */}
      <FeaturesScene />
      
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] -translate-y-1/2 animate-pulse" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px] -translate-y-1/2 animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
          >
            Why Choose Us
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Built for the <span className="gradient-text glow-text">Future</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Everything you need to trade crypto like a pro. Powerful tools, 
            unmatched security, and the best user experience in DeFi.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
