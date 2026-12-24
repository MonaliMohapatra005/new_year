import { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { toPng } from 'html-to-image';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Download,
  Sparkles,
  Heart,
} from 'lucide-react';
import { getSurpriseById } from '../services/api';
import { getThemeConfig } from '../utils/themes';
import { useMusicPlayer } from '../hooks/useMusicPlayer';
import { useTypewriter } from '../hooks/useTypewriter';
import FireworksCanvas from '../components/FireworksCanvas';
import FloatingParticles from '../components/FloatingParticles';
import GlowingGiftBox from '../components/GlowingGiftBox';
import LoadingScreen from '../components/LoadingScreen';

export default function SurpriseExperiencePage() {
  const { id } = useParams();
  const [surprise, setSurprise] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 'welcome' | 'opening' | 'revealed'
  const [stage, setStage] = useState('welcome');
  const cardRef = useRef(null);

  useEffect(() => {
    const fetchSurprise = async () => {
      try {
        setLoading(true);
        const data = await getSurpriseById(id);
        setSurprise(data);
      } catch (err) {
        setError(
          err.response?.data?.message || 'This surprise link could not be found or has expired.'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchSurprise();
  }, [id]);

  const theme = getThemeConfig(surprise?.theme);
  const { isPlaying, start: startMusic, toggle: toggleMusic } = useMusicPlayer(
    surprise?.music || 'festive-chimes'
  );
  const { displayed: typedMessage } = useTypewriter(
    surprise?.message || '',
    26,
    stage === 'revealed'
  );

  const fireConfetti = () => {
    const colors = theme.confettiColors;
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.55 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.6 },
        colors,
      });
    }, 300);
  };

  const handleOpenGift = () => {
    if (stage !== 'welcome') return;
    setStage('opening');
    startMusic();
    fireConfetti();

    setTimeout(() => {
      setStage('revealed');
    }, 900);
  };

  const handleReplay = () => {
    setStage('welcome');
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      });
      const link = document.createElement('a');
      link.download = `happy-new-year-2027-${surprise.receiverName}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      // Ignore download errors if external images block CORS
    }
  };

  if (loading) {
    return <LoadingScreen message="Unwrapping your New Year 2027 magic..." />;
  }

  if (error || !surprise) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#090418] px-4 text-center">
        <div className="glass-card max-w-md rounded-3xl p-8">
          <div className="mb-3 text-4xl">🕯️</div>
          <h1 className="font-display text-2xl font-bold text-amber-200">
            Surprise Unavailable
          </h1>
          <p className="mt-2 text-sm text-purple-100/80">{error}</p>
          <Link
            to="/create"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 px-6 py-3 text-sm font-bold text-white"
          >
            Create Your Own Surprise 🎁
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: surprise.backgroundColor || '#090418' }}
      className="relative min-h-screen overflow-hidden text-white"
    >
      <div className={`pointer-events-none fixed inset-0 bg-gradient-to-br ${theme.gradient} opacity-80`} />
      <FireworksCanvas intensity={stage === 'revealed' ? 'high' : 'normal'} />
      <FloatingParticles type={theme.particleType} count={22} />

      {/* Floating Music Control */}
      {surprise.music !== 'none' && (
        <button
          type="button"
          onClick={toggleMusic}
          className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-amber-200 backdrop-blur-md hover:bg-black/60 transition"
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </button>
      )}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-4 py-12 sm:px-6">
        <AnimatePresence mode="wait">
          {stage !== 'revealed' ? (
            <motion.div
              key="welcome-stage"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-md"
              >
                <Sparkles className="h-4 w-4" />
                <span>A Special 2027 Gift</span>
              </motion.div>

              <h1 className="font-display text-3xl font-bold leading-snug sm:text-5xl">
                Hey <span className={theme.accentText}>{surprise.receiverName}</span>!
                <br />
                Someone has a special surprise for you ❤️
              </h1>

              <div className="my-12">
                <GlowingGiftBox
                  onClick={handleOpenGift}
                  isOpening={stage === 'opening'}
                  size="lg"
                />
              </div>

              <motion.p
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-base font-medium text-amber-200 sm:text-lg"
              >
                Tap the gift to open your surprise 🎁
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="revealed-stage"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full space-y-6"
            >
              {/* Downloadable Greeting Card */}
              <div
                ref={cardRef}
                style={{ backgroundColor: surprise.backgroundColor || '#090418' }}
                className={`relative overflow-hidden rounded-3xl border ${theme.border} ${theme.cardBg} p-6 sm:p-10 text-center shadow-2xl backdrop-blur-xl`}
              >
                {/* Sender & Receiver Photos */}
                {(surprise.senderPhoto || surprise.receiverPhoto) && (
                  <div className="mb-5 flex items-center justify-center -space-x-3">
                    {surprise.senderPhoto && (
                      <img
                        src={surprise.senderPhoto}
                        alt={surprise.senderName}
                        className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border-2 border-amber-300 object-cover shadow-lg"
                      />
                    )}
                    {surprise.receiverPhoto && (
                      <img
                        src={surprise.receiverPhoto}
                        alt={surprise.receiverName}
                        className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border-2 border-pink-400 object-cover shadow-lg"
                      />
                    )}
                  </div>
                )}

                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`font-display text-3xl font-bold sm:text-5xl ${theme.accentText}`}
                >
                  Advance Happy New Year 2027, {surprise.receiverName}! ❤️
                </motion.h1>

                {/* Typewriter Message */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-5 sm:p-6">
                  <p className="whitespace-pre-line text-base leading-relaxed text-white/95 sm:text-lg">
                    {typedMessage}
                    <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-amber-300 align-middle" />
                  </p>
                  {surprise.signature && (
                    <p className="mt-4 font-script text-2xl text-amber-300">
                      — {surprise.signature}
                    </p>
                  )}
                </div>

                {/* Floating Photo Gallery */}
                {surprise.galleryPhotos && surprise.galleryPhotos.length > 0 && (
                  <div className="mt-7">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-purple-200/75">
                      Cherished Memories ✨
                    </p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {surprise.galleryPhotos.map((url, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: [0, -6, 0] }}
                          transition={{
                            opacity: { delay: 0.2 + idx * 0.1 },
                            y: { duration: 4 + (idx % 3), repeat: Infinity, ease: 'easeInOut' },
                          }}
                          className="overflow-hidden rounded-2xl border border-white/15 shadow-lg"
                        >
                          <img
                            src={url}
                            alt={`Memory ${idx + 1}`}
                            className="h-32 sm:h-40 w-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Final Message */}
                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-sm sm:text-base text-purple-100/90">
                    May this year bring you endless happiness, love and success.
                  </p>
                  <p className="mt-1.5 flex items-center justify-center gap-1.5 font-display text-lg font-semibold text-amber-200">
                    <span>With love, {surprise.senderName}</span>
                    <Heart className="h-4 w-4 fill-pink-500 text-pink-500" />
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Replay Surprise</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCard}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg hover:brightness-110 transition"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Card</span>
                </button>

                <Link
                  to="/create"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-5 py-2.5 text-sm font-semibold text-amber-200 hover:bg-amber-400/20 transition"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Create Your Own</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

