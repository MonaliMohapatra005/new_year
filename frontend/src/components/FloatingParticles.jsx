import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function FloatingParticles({ type = 'stars', count = 18 }) {
  const items = useMemo(() => {
    const symbols =
      type === 'hearts'
        ? ['❤️', '💖', '💕', '✨']
        : type === 'petals'
        ? ['🌸', '🌺', '✨', '🌷']
        : ['✨', '⭐', '🌟', '💫'];

    return Array.from({ length: count }, (_, idx) => ({
      id: idx,
      symbol: symbols[idx % symbols.length],
      left: `${(idx * 17 + 7) % 96}%`,
      delay: (idx % 6) * 0.8,
      duration: 7 + (idx % 5) * 1.8,
      size: 12 + (idx % 4) * 5,
    }));
  }, [type, count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {items.map((item) => (
        <motion.span
          key={item.id}
          initial={{ y: -40, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '105vh'],
            opacity: [0, 0.85, 0.85, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: item.left, fontSize: `${item.size}px` }}
          className="absolute top-0 select-none drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]"
        >
          {item.symbol}
        </motion.span>
      ))}
    </div>
  );
}

