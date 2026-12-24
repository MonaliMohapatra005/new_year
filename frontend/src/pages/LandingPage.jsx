import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Share2, Wand2 } from 'lucide-react';
import FireworksCanvas from '../components/FireworksCanvas';
import FloatingParticles from '../components/FloatingParticles';
import GlowingGiftBox from '../components/GlowingGiftBox';

export default function LandingPage() {
  return (
    <div className="relative min-h-[calc(100vh-69px)] overflow-hidden bg-gradient-to-b from-[#090418] via-[#1a0b3b] to-[#0b0724]">
      <FireworksCanvas intensity="normal" />
      <FloatingParticles type="stars" count={20} />

      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-purple-600/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-96 w-96 rounded-full bg-pink-600/20 blur-3xl" />

      <section className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-12 pb-20 text-center sm:px-6 sm:pt-16">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-amber-200 backdrop-blur-md"
        >
          <Sparkles className="h-4 w-4 text-amber-300" />
          <span>Advance Happy New Year 2027 • Personalized Greeting Experience</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
        >
          <span className="text-gradient-gold">
            ✨ Create a Magical Surprise for Someone Special ✨
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-5 max-w-2xl text-base text-purple-100/85 sm:text-xl"
        >
          Make their New Year unforgettable with a personalized surprise!
        </motion.p>

        {/* Center Glowing Gift Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="my-10 sm:my-12"
        >
          <Link to="/create" aria-label="Create Your Surprise">
            <GlowingGiftBox size="lg" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <Link
            to="/create"
            className="shimmer-btn inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 px-8 py-4 text-base sm:text-lg font-bold text-white shadow-2xl shadow-pink-500/35 ring-2 ring-amber-300/30"
          >
            <span>Create Your Surprise 🎁</span>
          </Link>
        </motion.div>

        {/* Feature Highlights */}
        <div className="mt-16 grid w-full grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            {
              icon: Wand2,
              title: '6 Magical Themes',
              desc: 'Golden Luxury, Romantic Pink, Purple Galaxy, Fireworks & more.',
            },
            {
              icon: Heart,
              title: 'Photos & Music',
              desc: 'Add your favorite memories, typewriter wishes & festive melodies.',
            },
            {
              icon: Share2,
              title: 'Instant WhatsApp Share',
              desc: 'Generate a unique secret link and send it in one tap.',
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 + idx * 0.1 }}
              className="glass-card rounded-2xl p-6 text-left"
            >
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/20 to-pink-500/20 text-amber-300">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-1.5 text-sm text-purple-100/75">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

