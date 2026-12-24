import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ABOUT_REELS_AND_REVIEWS, ABOUT_COLLAGE, FOUNDERS } from '../data/stitchData';
import { CONTACT_INFO } from '../utils/constants';
import ReelLightboxModal from '../components/ReelLightboxModal';
import OptimizedImage from '../components/OptimizedImage';

export default function AboutUsPage() {
  useDocumentTitle('About Us & Philosophy | SHOTHOUSE');
  const [activeReel, setActiveReel] = useState(null);

  return (
    <div className="flex flex-col w-full">
      {/* Atelier Hero & Philosophy Section */}
      <section className="relative w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin pt-space-md pb-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-space-md">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-secondary" />
              <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest">
                Our Philosophy
              </span>
            </div>

            <div className="space-y-4">
              <p className="font-quote-italic text-quote-italic text-secondary italic">
                Every Moment Deserves to Be Remembered.
              </p>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                SHOTHOUSE
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Founded on the conviction that wedding filmmaking and fine art portraiture deserve
                the patience of cinema, SHOTHOUSE crafts heirloom archives for discerning families
                across India and international destinations.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="#reels"
                className="px-8 py-4 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary transition-colors duration-300 shadow-md"
              >
                Watch Wedding Reels
              </a>
              <Link
                to="/services"
                className="px-8 py-4 bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-widest hover:bg-surface-container-highest transition-colors duration-300"
              >
                Explore Services
              </Link>
            </div>
          </div>

          {/* Right Editorial Collage */}
          <div className="lg:col-span-6 relative mt-space-lg lg:mt-0">
            <div className="relative bg-surface-container-low p-4 md:p-6 shadow-xl">
              <div className="w-full aspect-[16/10] overflow-hidden bg-surface-container">
                <OptimizedImage
                  src={ABOUT_COLLAGE.mainImage}
                  alt={ABOUT_COLLAGE.mainAlt}
                  priority
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="absolute -bottom-8 -left-6 md:-bottom-10 md:-left-8 w-44 md:w-56 aspect-square p-2 bg-surface shadow-2xl">
                <div className="w-full h-full overflow-hidden bg-surface-container-high">
                  <OptimizedImage
                    src={ABOUT_COLLAGE.insetImage}
                    alt={ABOUT_COLLAGE.insetAlt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>

              <div className="absolute top-4 right-4 bg-surface/95 backdrop-blur-md px-4 py-2 border-0 shadow-sm">
                <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest">
                  Heritage Chronicle
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wedding Reels & Couple Reviews Section */}
      <section id="reels" className="w-full bg-surface-container-low py-space-xl scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-space-lg">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-[0.25em]">
              Wedding Photography &amp; Reels Showcase
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Client Feedback</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {ABOUT_REELS_AND_REVIEWS.map((card) => {
              const isDark = card.dark;

              return (
                <article
                  key={card.id}
                  className={`flex flex-col justify-between relative group hover:-translate-y-1 transition-transform duration-300 overflow-hidden ${
                    isDark ? 'bg-primary text-on-primary shadow-2xl' : 'bg-surface shadow-md'
                  }`}
                >
                  <div>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveReel(card)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveReel(card);
                        }
                      }}
                      className={`relative w-full aspect-[9/13] overflow-hidden cursor-pointer ${
                        isDark ? 'bg-primary-container' : 'bg-surface-container'
                      }`}
                    >
                      <OptimizedImage
                        src={card.image}
                        alt={card.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${
                          isDark
                            ? 'from-primary/90 via-primary/20'
                            : 'from-primary/85 via-primary/15'
                        } to-primary/30`}
                      />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <span
                          className={`px-2.5 py-1 font-label-caps text-[10px] uppercase tracking-wider ${
                            isDark
                              ? 'bg-secondary-container text-on-secondary-container'
                              : 'bg-surface/90 backdrop-blur-md text-on-surface'
                          }`}
                        >
                          {card.category}
                        </span>
                        <span className="px-2 py-0.5 bg-primary/75 backdrop-blur-md text-on-primary font-label-caps text-[10px] tracking-widest">
                          {card.duration}
                        </span>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-surface/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-surface/45">
                          <span className="material-symbols-outlined text-2xl ml-0.5">
                            play_arrow
                          </span>
                        </div>
                      </div>

                      <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white space-y-1">
                        <div className="flex items-center gap-1 text-[10px] text-tertiary-fixed font-label-caps tracking-widest uppercase">
                          <span className="material-symbols-outlined text-[13px]">music_note</span>
                          <span className="truncate">{card.audio}</span>
                        </div>
                        <h3 className="font-headline-sm text-[1.25rem] leading-snug text-white">
                          {card.title}
                        </h3>
                        <p className="font-body-sm text-xs text-white/80">{card.venue}</p>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          className={`flex items-center gap-0.5 ${
                            isDark ? 'text-secondary-fixed' : 'text-secondary'
                          }`}
                          aria-label="5 out of 5 stars"
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              className="material-symbols-outlined text-[15px]"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              star
                            </span>
                          ))}
                        </div>
                        <span
                          className={`font-label-caps text-[10px] uppercase tracking-widest ${
                            isDark ? 'text-secondary-fixed' : 'text-secondary'
                          }`}
                        >
                          {card.reviewLabel}
                        </span>
                      </div>
                      <blockquote
                        className={`font-quote-italic text-[1rem] leading-relaxed italic ${
                          isDark ? 'text-on-primary' : 'text-on-surface'
                        }`}
                      >
                        {card.quote}
                      </blockquote>
                    </div>
                  </div>

                  <div
                    className={`px-6 pb-6 pt-3 border-t flex items-center justify-between gap-2 ${
                      isDark ? 'border-white/15' : 'border-outline-variant/40'
                    }`}
                  >
                    <div>
                      <p
                        className={`font-label-caps text-[11px] uppercase tracking-wider font-semibold ${
                          isDark ? 'text-on-primary' : 'text-on-surface'
                        }`}
                      >
                        {card.couple}
                      </p>
                      <p
                        className={`font-body-sm text-xs ${
                          isDark ? 'text-on-primary/70' : 'text-on-surface-variant'
                        }`}
                      >
                        {card.shootType}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveReel(card)}
                      className={`font-label-caps text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1 shrink-0 ${
                        isDark
                          ? 'text-secondary-fixed hover:text-on-primary'
                          : 'text-secondary hover:text-primary'
                      }`}
                    >
                      <span>Play Reel</span>
                      <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founders of SHOTHOUSE */}
      <section id="founders" className="w-full bg-surface py-space-xl scroll-mt-20">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-space-lg">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-[0.25em]">
              Leadership &amp; Vision
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Founders of SHOTHOUSE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {FOUNDERS.map((founder) => (
              <article
                key={founder.name}
                className="bg-surface-container-low p-8 md:p-10 shadow-sm border border-outline-variant/20 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <span className="font-headline-sm text-headline-sm text-secondary-fixed">
                        {founder.initials}
                      </span>
                    </div>
                    <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest">
                      {founder.role}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-headline-md text-headline-md text-on-surface">
                      {founder.name}
                    </h3>
                    <p className="font-label-caps text-label-caps uppercase text-secondary tracking-widest">
                      {founder.title}
                    </p>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
                <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">
                  <span>{founder.tags[0]}</span>
                  <span>{founder.tags[1]}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry & Bookings Banner */}
      <section
        id="inquire"
        className="w-full bg-primary text-on-primary py-space-xl relative overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin text-center space-y-space-md relative z-10">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="font-label-caps text-label-caps uppercase text-secondary-fixed tracking-[0.25em]">
              Reserve Your Crew
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-primary">SHOTHOUSE</h2>
            <p className="font-quote-italic text-quote-italic text-secondary-fixed italic">
              Your Story. Our Frames. Forever Memories.
            </p>
            <p className="font-body-md text-body-md text-on-primary/80 pt-2">
              We accept a restricted number of booking dates each wedding season to guarantee
              dedicated artistic direction.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            {CONTACT_INFO.instagramAccounts.map((insta) => (
              <a
                key={insta.id}
                className="px-7 py-4 bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-colors duration-300 font-semibold shadow-lg"
                href={insta.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {insta.label}: {insta.handle}
              </a>
            ))}
            <a
              className="px-8 py-4 bg-primary-container text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-surface-container-high hover:text-on-surface transition-colors duration-300"
              href={CONTACT_INFO.emailHref}
            >
              Email Us
            </a>
            <Link
              to="/book"
              className="px-8 py-4 border border-secondary-fixed/50 text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary hover:border-secondary transition-colors duration-300"
            >
              Book Your Date
            </Link>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 md:gap-8 text-on-primary/60 font-label-caps text-label-caps uppercase tracking-widest">
            <span>Same-Day Data</span>
            <span>•</span>
            <span>30-Day Final Album Delivery</span>
            <span>•</span>
            <span>Cloud Access</span>
          </div>
        </div>
      </section>

      <ReelLightboxModal reel={activeReel} onClose={() => setActiveReel(null)} />
    </div>
  );
}
