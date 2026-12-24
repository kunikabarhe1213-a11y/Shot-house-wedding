import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import OptimizedImage from './OptimizedImage';
import { useModalBehavior } from '../hooks/useModalBehavior';

export default function GalleryModal({ items, activeIndex, onClose, onSelectIndex }) {
  const navigate = useNavigate();
  const item = activeIndex !== null && items ? items[activeIndex] : null;

  const handleNavigationKey = useCallback(
    (e) => {
      if (!items || items.length <= 1) return;
      if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    },
    [items, activeIndex, onSelectIndex]
  );

  useModalBehavior(Boolean(item), onClose, handleNavigationKey);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
    >
      <div className="relative w-full max-w-4xl bg-surface rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        <button
          type="button"
          aria-label="Close Gallery Viewer"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-primary/80 text-on-primary flex items-center justify-center hover:bg-secondary transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="lg:col-span-7 relative bg-primary-container aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
          <OptimizedImage
            src={item.image}
            alt={item.alt || item.title}
            priority
            className="w-full h-full object-cover"
          />
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous gallery item"
                onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                type="button"
                aria-label="Next gallery item"
                onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </>
          )}
        </div>

        <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-6 bg-surface">
          <div className="space-y-3">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
              {item.subtitle || item.chapter || item.badge}
            </span>
            <h3 className="font-headline-md text-headline-sm md:text-headline-md text-primary">
              {item.title}
            </h3>
            {(item.location || item.season) && (
              <p className="font-label-caps text-xs uppercase tracking-wider text-on-surface-variant">
                {item.location || item.season}
              </p>
            )}
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed pt-2">
              {item.description || item.narrative}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-outline-variant/30">
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/book?purpose=Wedding');
              }}
              className="w-full py-3.5 px-6 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary transition-colors"
            >
              Book Similar Celebration
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/packages');
              }}
              className="w-full py-3 px-6 bg-surface-container text-on-surface font-label-caps text-label-caps uppercase tracking-widest hover:bg-surface-container-high transition-colors"
            >
              Explore Wedding Packages
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
