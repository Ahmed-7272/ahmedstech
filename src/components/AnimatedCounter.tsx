import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useEffect } from 'react';

interface AnimatedCounterProps {
  target: number;
  label: string;
  suffix?: string;
  index: number;
}

const AnimatedCounter = ({ target, label, suffix = '', index }: AnimatedCounterProps) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.round(latest));
  const springCount = useSpring(count, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const timer = setTimeout(() => {
      count.set(target);
    }, 500 + index * 200);

    return () => clearTimeout(timer);
  }, [target, count, index]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.2,
        type: "spring",
        stiffness: 200
      }}
      className="text-center space-y-2"
    >
      <div className="text-4xl font-bold gradient-text">
        <motion.span>{rounded}</motion.span>
        <span>{suffix}</span>
      </div>
      <p className="text-muted-foreground font-medium">{label}</p>
    </motion.div>
  );
};

export default AnimatedCounter;