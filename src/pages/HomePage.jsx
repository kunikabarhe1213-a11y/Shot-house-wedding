import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  HERO_SLIDES,
  HOME_GALLERIES,
  HOME_SERVICE_PLINTHS,
  FEATURED_STORIES,
  HOME_TESTIMONIALS,
} from '../data/stitchData';
import { CONTACT_INFO } from '../utils/constants';
import GalleryModal from '../components/GalleryModal';
import ReelLightboxModal from '../components/ReelLightboxModal';
import OptimizedImage from '../components/OptimizedImage';

const GALLERY_FILTERS = [
  { id: 'all', label: 'All Chronicles' },
  { id: 'royal', label: 'Royal Weddings' },
  { id: 'portraits', label: 'Editorial Portraits' },
  { id: 'rituals', label: 'Sacred Rituals' },
];

export default function HomePage() {
  useDocumentTitle('SHOTHOUSE WEDDINGS | Editorial Luxury Photography & Cinematography');

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [galleryModalState, setGalleryModalState] = useState({ items: null, index: null });
  const [activeReel, setActiveReel] = useState(null);
  const touchStartX = useRef(0);

  const totalSlides = HERO_SLIDES.length;

  const goToSlide = useCallback(
    (index) => {
      setCurrentSlide(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides, currentSlide]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (galleryModalState.items || activeReel) return;
      if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
      if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentSlide, goToSlide, galleryModalState.items, activeReel]);

  const filteredGalleries =
    activeFilter === 'all'
      ? HOME_GALLERIES
      : HOME_GALLERIES.filter((item) => item.categories.includes(activeFilter));

  return (
    <div className="flex flex-col w-full text-on-surface">
      {/* HERO SECTION: Top Editorial Headline + Full-Screen Fitted Carousel */}
      <section
        id="hero-carousel-section"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0].screenX;
        }}
        onTouchEnd={(e) => {
          const endX = e.changedTouches[0].screenX;
          if (endX < touchStartX.current - 40) goToSlide(currentSlide + 1);
          if (endX > touchStartX.current + 40) goToSlide(currentSlide - 1);
        }}
        className="relative w-full bg-primary-container text-on-primary overflow-hidden flex flex-col"
      >
        {/* Top Hero Header & CTAs */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin pt-8 pb-6 md:pt-10 md:pb-8 border-b border-primary-fixed/15">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <h1 className="font-headline-lg text-headline-md sm:text-headline-lg lg:text-[3.75rem] text-on-primary font-normal leading-[1.08] tracking-tight">
                Every Story Deserves to Be Remembered.
              </h1>
              <p className="font-body-lg text-body-md md:text-body-lg text-primary-fixed/90 max-w-2xl">
                Every glance, heirloom ring, and sacred promise captured with timeless poise, warm
                golden illumination, and museum-grade intimacy.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-space-sm shrink-0">
              <Link
                to="/about#reels"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest transition-all duration-300 hover:bg-secondary hover:text-on-secondary shadow-lg border border-secondary/40"
              >
                Explore Our Reels
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps uppercase tracking-widest font-semibold transition-all duration-300 hover:bg-surface hover:text-on-surface shadow-sm"
              >
                Book Your Date
              </Link>
            </div>
          </div>
        </div>

        {/* Full-Width Horizontal Sliding Carousel Stage */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] overflow-hidden bg-primary-container">
          <div
            className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.index}
                className={`w-full h-full shrink-0 overflow-hidden ${
                  idx === currentSlide ? 'hero-slide active' : 'hero-slide'
                }`}
              >
                <OptimizedImage
                  src={slide.image}
                  alt={slide.alt}
                  priority={idx === 0}
                  className="hero-zoom-img block w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Left & Right Frosted Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 z-30">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => goToSlide(currentSlide - 1)}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-black/50 hover:bg-secondary/90 text-on-primary backdrop-blur-md border border-white/20 hover:border-secondary transition-all duration-300 shadow-xl group"
            >
              <span className="material-symbols-outlined text-2xl md:text-3xl transition-transform duration-300 group-hover:-translate-x-0.5">
                chevron_left
              </span>
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 z-30">
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => goToSlide(currentSlide + 1)}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center bg-black/50 hover:bg-secondary/90 text-on-primary backdrop-blur-md border border-white/20 hover:border-secondary transition-all duration-300 shadow-xl group"
            >
              <span className="material-symbols-outlined text-2xl md:text-3xl transition-transform duration-300 group-hover:translate-x-0.5">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Stats & Slide Progress Indicators */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin py-5 border-t border-primary-fixed/15 flex flex-col xl:flex-row xl:items-center justify-between gap-6 text-on-primary">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1">
            <div className="flex items-center gap-3">
              <span className="font-headline-sm text-headline-sm text-secondary-fixed-dim">
                12+
              </span>
              <span className="font-body-sm text-body-sm text-primary-fixed font-light">
                Years Documenting
                <br />
                Royal Legacies
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-headline-sm text-headline-sm text-secondary-fixed-dim">
                420+
              </span>
              <span className="font-body-sm text-body-sm text-primary-fixed font-light">
                Curated Global
                <br />
                Celebrations
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary-fixed-dim text-2xl">
                auto_awesome
              </span>
              <span className="font-body-sm text-body-sm text-primary-fixed font-light">
                Featured in Vogue Weddings
                <br />
                &amp; Harper&apos;s Bazaar Bride
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Hero slide indicators"
            className="flex items-center gap-3 md:gap-4 overflow-x-auto pb-1 no-scrollbar"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentSlide;
              const isCompleted = idx < currentSlide;
              return (
                <button
                  key={slide.index}
                  type="button"
                  role="tab"
                  aria-label={slide.ariaLabel}
                  aria-selected={isActive}
                  onClick={() => goToSlide(idx)}
                  className={`text-left group transition-all duration-300 flex-shrink-0 ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`font-label-caps text-[11px] tracking-widest font-semibold ${
                        isActive ? 'text-secondary-fixed-dim' : 'text-primary-fixed/70'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="w-20 sm:w-24 md:w-28 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div
                      key={isActive ? `active-${currentSlide}` : `idle-${idx}`}
                      className={`h-full bg-secondary-fixed-dim ${
                        isActive ? 'slide-progress-active' : ''
                      }`}
                      style={{ width: isCompleted ? '100%' : '0%' }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: PERMANENT ARCHIVE / WEDDING GALLERIES */}
      <section id="portfolio" className="w-full py-space-xl bg-surface-container-low">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-space-xs">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary">
                Permanent Archive
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Galleries</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 font-label-caps text-label-caps uppercase tracking-wider transition-colors duration-300 ${
                    activeFilter === filter.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {filteredGalleries.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setGalleryModalState({ items: filteredGalleries, index: idx })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setGalleryModalState({ items: filteredGalleries, index: idx });
                  }
                }}
                className={`${item.colSpan} group bg-surface p-space-md shadow-sm transition-all duration-500 hover:shadow-lg cursor-pointer`}
              >
                <div className={`relative overflow-hidden ${item.aspect} bg-surface-container`}>
                  <OptimizedImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-sm px-3 py-1 font-label-caps text-label-caps uppercase text-on-surface tracking-wider">
                    {item.badge}
                  </div>
                  <div className="absolute inset-0 bg-primary/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-on-primary font-label-caps text-label-caps uppercase tracking-widest inline-flex items-center gap-2">
                      {item.hoverCta}{' '}
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest">
                      {item.subtitle}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mt-1">
                      {item.title}
                    </h3>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {item.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: CINEMATOGRAPHY, SHORT FILMS & DOCUMENTARIES PLINTHS */}
      <section id="services" className="w-full py-space-xl bg-surface">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-space-xs">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary">
                Cinema &amp; Motion Repertoire
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Photography, Short Films &amp; Documentaries
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-widest text-secondary hover:text-primary border-b border-secondary pb-1 transition-colors self-start md:self-auto"
            >
              <span>Explore Full Repertoire</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter">
            {HOME_SERVICE_PLINTHS.map((plinth) => (
              <div
                key={plinth.id}
                className={`${plinth.colSpan} group relative overflow-hidden bg-primary-container p-space-md flex flex-col justify-between shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
                >
                  <OptimizedImage
                    alt=""
                    src={plinth.image}
                    className="cinema-backdrop-motion w-full h-full object-cover object-center opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/50" />
                </div>

                <div className="relative z-10 space-y-space-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-secondary-fixed shadow-sm">
                      <span className="material-symbols-outlined text-2xl">{plinth.icon}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveReel({
                          image: plinth.image,
                          title: plinth.reelTitle,
                          couple: plinth.reelCouple,
                          venue: plinth.reelVenue,
                          duration: plinth.reelDuration,
                          audio: plinth.reelAudio,
                          category: plinth.tag,
                          purposeValue: plinth.title,
                        })
                      }
                      className="inline-flex items-center gap-1.5 bg-black/50 hover:bg-secondary/90 backdrop-blur-md border border-white/15 px-2.5 py-1 font-label-caps text-[10px] uppercase tracking-widest text-primary-fixed hover:text-on-secondary transition-colors"
                    >
                      <span className="material-symbols-outlined text-[13px] text-secondary-fixed">
                        play_circle
                      </span>
                      <span>Watch Reel</span>
                    </button>
                  </div>

                  <span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary-fixed block">
                    {plinth.tag}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-primary">
                    {plinth.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-primary-fixed/90 leading-relaxed">
                    {plinth.description}
                  </p>
                </div>

                <div className="relative z-10 pt-space-md border-t border-white/15 mt-space-md flex items-center justify-between gap-2">
                  <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary-fixed-dim text-[11px]">
                    {plinth.footer}
                  </span>
                  <Link
                    to={plinth.targetLink}
                    aria-label={`Explore ${plinth.title}`}
                    className="text-secondary-fixed hover:text-white transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED WEDDING STORIES */}
      <section id="stories" className="w-full py-space-xl bg-surface-container-low">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-space-xs">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary">
                Featured Wedding Stories
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Selected Love Chronicles
              </h2>
            </div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-widest text-on-surface hover:text-secondary border-b border-secondary pb-1 transition-colors self-start md:self-auto"
            >
              <span>View Packages</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="space-y-space-md">
            {FEATURED_STORIES.map((story, idx) => (
              <article
                key={story.id}
                className="bg-surface p-space-md shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
                  <div
                    className={`lg:col-span-5 overflow-hidden aspect-[16/10] bg-surface-container ${
                      story.reverse ? 'order-1 lg:order-2' : ''
                    }`}
                  >
                    <OptimizedImage
                      src={story.image}
                      alt={story.alt}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div
                    className={`lg:col-span-7 space-y-space-sm ${
                      story.reverse ? 'order-2 lg:order-1' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary">
                        {story.chapter}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
                        {story.season}
                      </span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-surface">
                      {story.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {story.narrative}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryModalState({ items: FEATURED_STORIES, index: idx })
                        }
                        className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-widest text-on-surface border-b border-secondary pb-1 transition-colors hover:text-secondary"
                      >
                        <span>Read Story &amp; Watch Film</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CLIENT TESTIMONIALS & PRESS */}
      <section id="testimonials" className="w-full py-space-xl bg-surface">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-space-lg">
          <div className="text-center max-w-xl mx-auto space-y-space-xs">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary">
              Whispers of Praise
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Memories Given Immortality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {HOME_TESTIMONIALS.map((review) => (
              <div
                key={review.couple}
                className="p-space-lg bg-surface-container-low flex flex-col justify-between shadow-sm relative"
              >
                <span className="font-headline-lg text-5xl text-secondary/30 absolute top-4 left-6 select-none font-serif">
                  “
                </span>
                <div className="relative z-10 pt-4 space-y-space-sm">
                  <p className="font-quote-italic text-quote-italic text-on-surface italic leading-relaxed">
                    {review.quote}
                  </p>
                </div>
                <div className="pt-space-md border-t border-surface-container mt-space-md">
                  <p className="font-headline-sm text-headline-sm text-on-surface">{review.couple}</p>
                  <p className="font-label-caps text-label-caps uppercase tracking-wider text-secondary">
                    {review.venue}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: ATELIER & CONCIERGE BANNER */}
      <section className="w-full py-space-xl bg-primary-container text-on-primary">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary-fixed">
              Ateliers &amp; Concierge
            </span>
            <h2 className="font-headline-lg text-headline-md md:text-headline-lg text-surface">
              New Delhi &amp; Mumbai Salons · Worldwide Commissions
            </h2>
            <p className="font-body-md text-body-md text-surface-dim">
              Explore our curated wedding, engagement, and pre-wedding collections or reserve your
              celebration dates directly with our studio producer.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/packages"
              className="px-7 py-4 bg-surface text-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary-fixed transition-colors"
            >
              View Packages
            </Link>
            <Link
              to="/book"
              className="px-7 py-4 bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps uppercase tracking-widest font-semibold hover:bg-white transition-colors"
            >
              Book Your Date
            </Link>
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 border border-secondary-fixed/50 text-surface font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary hover:border-secondary transition-colors"
            >
              WhatsApp Concierge
            </a>
          </div>
        </div>
      </section>

      <GalleryModal
        items={galleryModalState.items}
        activeIndex={galleryModalState.index}
        onClose={() => setGalleryModalState({ items: null, index: null })}
        onSelectIndex={(idx) => setGalleryModalState((prev) => ({ ...prev, index: idx }))}
      />

      <ReelLightboxModal reel={activeReel} onClose={() => setActiveReel(null)} />
    </div>
  );
}
