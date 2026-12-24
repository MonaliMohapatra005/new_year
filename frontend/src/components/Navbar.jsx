import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Gift } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const isSurprisePage = location.pathname.startsWith('/surprise/');

  if (isSurprisePage) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090418]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-pink-500 to-purple-600 shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Magic<span className="text-amber-300">2027</span>
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            to="/create"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-500/25 hover:brightness-110 transition-all"
          >
            <Gift className="h-4 w-4" />
            <span>Create Surprise</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

