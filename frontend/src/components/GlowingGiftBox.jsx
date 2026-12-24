import { motion } from 'framer-motion';

export default function GlowingGiftBox({ onClick, isOpening = false, size = 'lg', label }) {
  const dimensions = size === 'sm' ? 'w-28 h-28' : 'w-40 h-40 sm:w-48 sm:h-48';

  return (
    <div className="flex flex-col items-center justify-center">
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        animate={
          isOpening
            ? { scale: [1, 1.15, 0.9, 1.3], rotate: [0, -6, 6, 0], opacity: [1, 1, 1, 0] }
            : { y: [0, -10, 0] }
        }
        transition={
          isOpening
            ? { duration: 0.85, ease: 'easeInOut' }
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
        className={`relative ${dimensions} cursor-pointer focus:outline-none`}
        aria-label={label || 'Open New Year Gift'}
      >
        {/* Outer magical glow */}
        <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-amber-400/35 via-pink-500/35 to-purple-500/35 blur-2xl animate-pulse" />

        {/* Gift Lid */}
        <motion.div
          animate={isOpening ? { y: -45, rotate: -18, opacity: 0 } : { y: 0, rotate: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-20 mx-auto h-[26%] w-[108%] -ml-[4%] rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 shadow-lg border border-white/25 flex items-center justify-center"
        >
          {/* Ribbon Bow */}
          <div className="absolute -top-5 flex items-center justify-center gap-1">
            <div className="h-6 w-7 rounded-full border-4 border-amber-300 bg-amber-400/30 -rotate-12" />
            <div className="h-6 w-7 rounded-full border-4 border-amber-300 bg-amber-400/30 rotate-12" />
          </div>
          <div className="h-full w-6 bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 shadow-inner" />
        </motion.div>

        {/* Gift Body */}
        <div className="relative z-10 mx-auto -mt-1 h-[72%] w-[94%] rounded-b-2xl bg-gradient-to-br from-purple-600 via-fuchsia-600 to-pink-600 shadow-2xl border border-white/20 flex items-center justify-center overflow-hidden">
          <div className="h-full w-6 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 shadow-md" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/15" />
          <span className="absolute text-2xl sm:text-3xl drop-shadow">🎁</span>
        </div>
      </motion.button>
    </div>
  );
}

