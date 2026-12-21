import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OptimizedImage from './OptimizedImage';
import { useModalBehavior } from '../hooks/useModalBehavior';

export default function ReelLightboxModal({ reel, onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(18);
  const navigate = useNavigate();

  useModalBehavior(Boolean(reel), onClose);

  useEffect(() => {
    if (!reel) return;
    setIsPlaying(true);
    setProgress(12);
  }, [reel]);

  useEffect(() => {
    if (!reel || !isPlaying) return undefined;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 350);
    return () => clearInterval(interval);
  }, [reel, isPlaying]);

  if (!reel) return null;

  const durationText = reel.duration || '0:48';
  const elapsedSeconds = Math.round((progress / 100) * 48);
  const elapsedDisplay = `0:${String(elapsedSeconds).padStart(2, '0')}`;

  return (
    <div
      id="reel-lightbox-modal"
      role="dialog"
      aria-modal="true"
      aria-label={reel.title || 'Reel Preview'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 transition-opacity duration-300"
    >
      <div className="relative w-full max-w-[400px] bg-primary rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-white/10">
        <button
          type="button"
          aria-label="Close Reel Preview"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        <div className="relative w-full aspect-[9/16] bg-black overflow-hidden flex items-center justify-center">
          <OptimizedImage
            src={reel.image}
            alt={reel.title || 'Reel Preview'}
            priority
            className={`w-full h-full object-cover opacity-90 transition-transform duration-[4000ms] ease-out ${
              isPlaying ? 'scale-105' : 'scale-100'
            }`}
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label={isPlaying ? 'Pause Reel' : 'Play Reel'}
              onClick={() => setIsPlaying((prev) => !prev)}
              className="w-20 h-20 rounded-full bg-white/25 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:scale-105 transition-transform"
            >
              <span className="material-symbols-outlined text-4xl">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
          </div>

          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 bg-surface/90 backdrop-blur-md font-label-caps text-[11px] uppercase tracking-wider text-on-surface rounded-full">
              {reel.category || 'Cinema Reel'}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black via-black/75 to-transparent space-y-3">
            <div className="flex items-center gap-2 text-white/90 text-xs">
              <span className="material-symbols-outlined text-[15px] text-tertiary-fixed">
                music_note
              </span>
              <span className="truncate font-label-caps tracking-wider text-[11px]">
                {reel.audio || 'Original Score'}
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="font-headline-sm text-lg text-white font-medium">{reel.title}</h4>
              <p className="text-xs text-white/75 font-light">
                {reel.couple} · {reel.venue}
              </p>
            </div>

            <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
              <div
                className="bg-secondary-fixed h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/60 font-mono">
              <span>{elapsedDisplay}</span>
              <span>{durationText}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                navigate(`/book?purpose=${encodeURIComponent(reel.purposeValue || 'Wedding')}`);
              }}
              className="w-full mt-2 py-2.5 bg-secondary-fixed text-on-secondary-fixed font-label-caps text-[11px] uppercase tracking-widest font-semibold hover:bg-white transition-colors"
            >
              Reserve Similar Commission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
