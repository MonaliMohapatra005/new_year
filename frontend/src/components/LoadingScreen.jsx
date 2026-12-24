import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function LoadingScreen({ message = 'Preparing your New Year magic...' }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090418] px-4 text-center">
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.15, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 shadow-xl shadow-pink-500/30"
      >
        <Sparkles className="h-8 w-8 text-white" />
      </motion.div>
      <p className="font-display text-xl text-amber-200">{message}</p>
    </div>
  );
}

