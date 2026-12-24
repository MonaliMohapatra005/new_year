import { Sparkles, Music } from 'lucide-react';
import { getThemeConfig, MUSIC_TRACKS } from '../utils/themes';

export default function LivePreviewCard({ formData, senderPreview, receiverPreview, galleryPreviews }) {
  const theme = getThemeConfig(formData.theme);
  const track = MUSIC_TRACKS.find((t) => t.id === formData.music);

  return (
    <div className="sticky top-24">
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          Live Preview
        </span>
        <span className="text-xs text-purple-200/70">
          {theme.emoji} {theme.name}
        </span>
      </div>

      <div
        style={{ backgroundColor: formData.backgroundColor || '#090418' }}
        className={`relative overflow-hidden rounded-3xl border ${theme.border} p-6 shadow-2xl transition-colors duration-300`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-80`} />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-amber-200 backdrop-blur-md">
            <Music className="h-3 w-3" />
            <span>{track ? track.name : 'Festive Chimes'}</span>
          </div>

          {/* Sender & Receiver Avatars */}
          {(senderPreview || receiverPreview) && (
            <div className="my-3 flex items-center justify-center -space-x-3">
              {senderPreview && (
                <img
                  src={senderPreview}
                  alt="Sender"
                  className="h-14 w-14 rounded-full border-2 border-amber-300 object-cover shadow-lg"
                />
              )}
              {receiverPreview && (
                <img
                  src={receiverPreview}
                  alt="Receiver"
                  className="h-14 w-14 rounded-full border-2 border-pink-400 object-cover shadow-lg"
                />
              )}
            </div>
          )}

          <p className="text-xs uppercase tracking-widest text-purple-200/80">
            Advance Happy New Year 2027
          </p>
          <h3 className={`mt-1 font-display text-2xl font-bold ${theme.accentText}`}>
            Dear {formData.receiverName?.trim() || 'Someone Special'} ❤️
          </h3>

          <div className={`mt-4 w-full rounded-2xl border ${theme.border} ${theme.cardBg} p-4 backdrop-blur-md`}>
            <p className="whitespace-pre-line text-sm leading-relaxed text-white/90">
              {formData.message?.trim() ||
                'Wishing you a magical 2027 filled with endless joy, love, and unforgettable moments!'}
            </p>
            {formData.signature?.trim() && (
              <p className="mt-3 font-script text-xl text-amber-300">
                — {formData.signature.trim()}
              </p>
            )}
          </div>

          {/* Gallery Preview */}
          {galleryPreviews.length > 0 && (
            <div className="mt-4 grid w-full grid-cols-3 gap-2">
              {galleryPreviews.slice(0, 6).map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Memory ${idx + 1}`}
                  className="h-16 w-full rounded-xl object-cover border border-white/15"
                />
              ))}
            </div>
          )}

          <p className="mt-5 text-xs text-purple-100/75">
            With love,{' '}
            <span className="font-semibold text-white">
              {formData.senderName?.trim() || 'Your Secret Admirer'}
            </span>{' '}
            ✨
          </p>
        </div>
      </div>
    </div>
  );
}

