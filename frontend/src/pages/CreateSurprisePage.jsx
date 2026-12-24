import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Upload,
  Check,
  Copy,
  ExternalLink,
  Share2,
  X,
  AlertCircle,
  Loader2,
  Calendar,
} from 'lucide-react';
import { THEMES, BACKGROUND_PRESETS, MUSIC_TRACKS } from '../utils/themes';
import { uploadImages, createSurprise } from '../services/api';
import LivePreviewCard from '../components/LivePreviewCard';

export default function CreateSurprisePage() {
  const [formData, setFormData] = useState({
    senderName: '',
    receiverName: '',
    message: '',
    signature: '',
    theme: 'golden-luxury',
    backgroundColor: '#090418',
    music: 'festive-chimes',
    expiresAt: '',
  });

  const [senderFile, setSenderFile] = useState(null);
  const [senderPreview, setSenderPreview] = useState('');

  const [receiverFile, setReceiverFile] = useState(null);
  const [receiverPreview, setReceiverPreview] = useState('');

  const [galleryFiles, setGalleryFiles] = useState([]);
  const [galleryPreviews, setGalleryPreviews] = useState([]);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [createdSurprise, setCreatedSurprise] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSingleImage = (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setSubmitError('Please select a valid image file.');
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    if (type === 'sender') {
      setSenderFile(file);
      setSenderPreview(previewUrl);
    } else {
      setReceiverFile(file);
      setReceiverPreview(previewUrl);
    }
  };

  const handleGalleryImages = (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) return;

    const combinedFiles = [...galleryFiles, ...files].slice(0, 8);
    const combinedPreviews = combinedFiles.map((f) => URL.createObjectURL(f));
    setGalleryFiles(combinedFiles);
    setGalleryPreviews(combinedPreviews);
  };

  const removeGalleryImage = (index) => {
    const nextFiles = galleryFiles.filter((_, i) => i !== index);
    const nextPreviews = galleryPreviews.filter((_, i) => i !== index);
    setGalleryFiles(nextFiles);
    setGalleryPreviews(nextPreviews);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.senderName.trim()) nextErrors.senderName = 'Please enter your name.';
    if (!formData.receiverName.trim()) nextErrors.receiverName = 'Please enter receiver name.';
    if (!formData.message.trim()) nextErrors.message = 'Please write a New Year message.';
    if (formData.expiresAt) {
      const selected = new Date(formData.expiresAt);
      if (selected <= new Date()) {
        nextErrors.expiresAt = 'Expiration date must be in the future.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      let senderPhotoUrl = '';
      let receiverPhotoUrl = '';
      let galleryUrls = [];

      if (senderFile) {
        const urls = await uploadImages([senderFile]);
        senderPhotoUrl = urls[0] || '';
      }
      if (receiverFile) {
        const urls = await uploadImages([receiverFile]);
        receiverPhotoUrl = urls[0] || '';
      }
      if (galleryFiles.length > 0) {
        galleryUrls = await uploadImages(galleryFiles);
      }

      const created = await createSurprise({
        ...formData,
        senderPhoto: senderPhotoUrl,
        receiverPhoto: receiverPhotoUrl,
        galleryPhotos: galleryUrls,
        expiresAt: formData.expiresAt || null,
      });

      setCreatedSurprise(created);
    } catch (err) {
      setSubmitError(
        err.response?.data?.message || 'Something went wrong while creating your surprise.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const shareUrl = createdSurprise
    ? `${window.location.origin}/surprise/${createdSurprise.uniqueId}`
    : '';

  const copyLink = async () => {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const whatsappUrl = createdSurprise
    ? `https://wa.me/?text=${encodeURIComponent(
        `✨ Hey ${createdSurprise.receiverName}! I made a special New Year 2027 surprise for you 🎁❤️\nOpen it here: ${shareUrl}`
      )}`
    : '#';

  if (createdSurprise) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-3xl p-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-pink-500 text-3xl shadow-lg">
            🎉
          </div>
          <h2 className="font-display text-3xl font-bold text-gradient-gold">
            Your Surprise is Ready!
          </h2>
          <p className="mt-2 text-sm text-purple-100/80">
            Share this unique link with <span className="font-semibold text-white">{createdSurprise.receiverName}</span> on WhatsApp or anywhere!
          </p>

          <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/15 bg-black/30 p-3">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="w-full bg-transparent text-sm text-amber-200 focus:outline-none"
            />
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition"
            >
              <Share2 className="h-4 w-4" />
              <span>Share on WhatsApp</span>
            </a>

            <Link
              to={`/surprise/${createdSurprise.uniqueId}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Preview Surprise</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setCreatedSurprise(null)}
            className="mt-6 text-xs text-purple-200/70 underline hover:text-white"
          >
            Create another surprise
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="font-display text-3xl font-bold sm:text-4xl text-gradient-gold">
          Customize Your New Year 2027 Surprise ✨
        </h1>
        <p className="mt-2 text-sm text-purple-100/75">
          Personalize every detail and watch your greeting come alive in real time.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form Section */}
        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7 space-y-6">
          {submitError && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 p-3.5 text-sm text-rose-200">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200">
                Sender Name *
              </label>
              <input
                type="text"
                name="senderName"
                value={formData.senderName}
                onChange={handleChange}
                placeholder="e.g. Alex"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-purple-300/40 focus:border-amber-400 focus:outline-none"
              />
              {errors.senderName && <p className="mt-1 text-xs text-rose-400">{errors.senderName}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200">
                Receiver Name *
              </label>
              <input
                type="text"
                name="receiverName"
                value={formData.receiverName}
                onChange={handleChange}
                placeholder="e.g. Maya"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-purple-300/40 focus:border-amber-400 focus:outline-none"
              />
              {errors.receiverName && <p className="mt-1 text-xs text-rose-400">{errors.receiverName}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200">
              Custom New Year Message *
            </label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Write something heartfelt for 2027..."
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-purple-300/40 focus:border-amber-400 focus:outline-none"
            />
            {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200">
              Personal Signature (Optional)
            </label>
            <input
              type="text"
              name="signature"
              value={formData.signature}
              onChange={handleChange}
              placeholder="e.g. Forever yours, Alex ❤️"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-purple-300/40 focus:border-amber-400 focus:outline-none"
            />
          </div>

          {/* Theme Selector */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-purple-200">
              Greeting Card Theme
            </label>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {Object.values(THEMES).map((t) => {
                const active = formData.theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, theme: t.id }))}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition ${
                      active
                        ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                        : 'border-white/10 bg-white/5 text-purple-100 hover:bg-white/10'
                    }`}
                  >
                    <span>{t.emoji}</span>
                    <span className="truncate">{t.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Background Color & Music */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-purple-200">
                Background Color
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {BACKGROUND_PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    title={preset.name}
                    onClick={() => setFormData((prev) => ({ ...prev, backgroundColor: preset.value }))}
                    style={{ backgroundColor: preset.value }}
                    className={`h-8 w-8 rounded-full border-2 transition ${
                      formData.backgroundColor === preset.value
                        ? 'border-amber-300 scale-110'
                        : 'border-white/25'
                    }`}
                  />
                ))}
                <input
                  type="color"
                  name="backgroundColor"
                  value={formData.backgroundColor}
                  onChange={handleChange}
                  className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent"
                  title="Custom color"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-purple-200">
                Background Music
              </label>
              <select
                name="music"
                value={formData.music}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/15 bg-[#150a30] px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                {MUSIC_TRACKS.map((track) => (
                  <option key={track.id} value={track.id}>
                    {track.emoji} {track.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sender & Receiver Photos */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200">
                Sender Photo (Optional)
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-white/20 bg-white/5 p-3 hover:bg-white/10 transition">
                {senderPreview ? (
                  <img src={senderPreview} alt="Sender preview" className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <Upload className="h-5 w-5 text-amber-300" />
                )}
                <span className="text-xs text-purple-100/80">
                  {senderFile ? senderFile.name : 'Upload sender photo'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleSingleImage(e, 'sender')}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200">
                Receiver Photo (Optional)
              </label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-white/20 bg-white/5 p-3 hover:bg-white/10 transition">
                {receiverPreview ? (
                  <img src={receiverPreview} alt="Receiver preview" className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <Upload className="h-5 w-5 text-pink-300" />
                )}
                <span className="text-xs text-purple-100/80">
                  {receiverFile ? receiverFile.name : 'Upload receiver photo'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleSingleImage(e, 'receiver')}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Gallery Photos */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-purple-200">
              Memory Gallery Photos (Up to 8)
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/5 p-4 text-center hover:bg-white/10 transition">
              <Upload className="mb-1.5 h-6 w-6 text-amber-300" />
              <span className="text-xs text-purple-100/80">
                Click to add gallery photos ({galleryPreviews.length}/8 selected)
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleGalleryImages}
                className="hidden"
              />
            </label>

            {galleryPreviews.length > 0 && (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {galleryPreviews.map((src, idx) => (
                  <div key={idx} className="group relative">
                    <img
                      src={src}
                      alt={`Gallery ${idx + 1}`}
                      className="h-16 w-full rounded-lg object-cover border border-white/15"
                    />
                    <button
                      type="button"
                      onClick={() => removeGalleryImage(idx)}
                      className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-white shadow"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Optional Expiration Date */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-purple-200">
              <Calendar className="h-3.5 w-3.5 text-amber-300" />
              <span>Link Expiration Date (Optional)</span>
            </label>
            <input
              type="datetime-local"
              name="expiresAt"
              value={formData.expiresAt}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            {errors.expiresAt && <p className="mt-1 text-xs text-rose-400">{errors.expiresAt}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="shimmer-btn flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 py-4 text-base font-bold text-white shadow-xl shadow-pink-500/25 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Creating Your Magic Link...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                <span>Generate Surprise Link 🎁</span>
              </>
            )}
          </button>
        </form>

        {/* Live Preview Section */}
        <div className="lg:col-span-5">
          <LivePreviewCard
            formData={formData}
            senderPreview={senderPreview}
            receiverPreview={receiverPreview}
            galleryPreviews={galleryPreviews}
          />
        </div>
      </div>
    </div>
  );
}

