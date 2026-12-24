import { Link } from 'react-router-dom';
import { Sparkles, Home } from 'lucide-react';
import FloatingParticles from '../components/FloatingParticles';

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-[calc(100vh-69px)] flex-col items-center justify-center overflow-hidden bg-[#090418] px-4 text-center">
      <FloatingParticles type="stars" count={15} />
      <div className="glass-card relative z-10 max-w-md rounded-3xl p-8">
        <p className="font-display text-6xl font-bold text-gradient-gold">404</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-white">
          Lost in the New Year Stars ✨
        </h1>
        <p className="mt-2 text-sm text-purple-100/75">
          The page or surprise you are looking for doesn’t exist or may have expired.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition"
          >
            <Home className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
          <Link
            to="/create"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Sparkles className="h-4 w-4" />
            <span>Create Surprise</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

