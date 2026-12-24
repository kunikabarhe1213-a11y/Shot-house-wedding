import { Link, useNavigate } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import OptimizedImage from '../components/OptimizedImage';
import {
  WEDDING_PACKAGES,
  ENGAGEMENT_PACKAGES,
  PREWEDDING_PACKAGES,
  PACKAGE_COMPARISON_ROWS,
} from '../data/stitchData';
import { CONTACT_INFO } from '../utils/constants';

function PackageShowcaseBlock({ pkg, onSelect }) {
  const isDark = pkg.dark;

  return (
    <div
      id={pkg.id}
      className={`scroll-mt-28 rounded-2xl p-6 md:p-12 ${
        isDark
          ? 'bg-primary-container text-on-primary shadow-2xl relative overflow-hidden border border-secondary/30'
          : 'bg-surface rounded-2xl shadow-sm border border-outline-variant/20'
      }`}
    >
      {isDark && (
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary/15 blur-3xl pointer-events-none" />
      )}

      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
          isDark ? 'relative z-10' : ''
        }`}
      >
        {/* Visual Showcase Imagery (Left) */}
        <div className="lg:col-span-6 space-y-4">
          <div
            className={`relative group rounded-xl overflow-hidden aspect-[4/3] ${
              isDark ? 'shadow-2xl bg-black' : 'shadow-lg bg-surface-container'
            }`}
          >
            <OptimizedImage
              alt={pkg.alt}
              src={pkg.image}
              className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                isDark ? 'opacity-95' : ''
              }`}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${
                isDark ? 'from-primary via-transparent' : 'from-primary/80 via-primary/20'
              } to-transparent`}
            />
            <div className="absolute bottom-5 left-5 right-5 text-on-primary">
              <span
                className={`font-label-caps text-[11px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold inline-block mb-2 ${
                  isDark
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface/20 backdrop-blur-md text-secondary-fixed border border-secondary-fixed/30'
                }`}
              >
                {pkg.badgeNumber}
              </span>
              <p className="font-headline-sm text-lg md:text-xl text-surface">{pkg.imageTitle}</p>
              <p className="font-body-sm text-xs md:text-sm text-surface-dim font-light mt-1">
                {pkg.imageSub}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            {pkg.quickSpecs.map((spec) => (
              <div
                key={spec.label}
                className={`p-3 rounded-lg ${
                  isDark
                    ? 'bg-surface/10 border border-secondary/20'
                    : 'bg-surface-container'
                }`}
              >
                <span
                  className={`font-label-caps text-[10px] uppercase font-semibold block ${
                    isDark ? 'text-secondary-fixed' : 'text-secondary'
                  }`}
                >
                  {spec.label}
                </span>
                <span
                  className={`text-xs font-medium ${
                    isDark ? 'text-surface-bright' : 'text-on-surface'
                  }`}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Description & Specs (Right) */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`px-3 py-1 rounded-full font-label-caps text-label-caps uppercase tracking-wider font-semibold ${
                  isDark
                    ? 'bg-secondary-fixed text-on-secondary-fixed'
                    : 'bg-surface-container text-secondary'
                }`}
              >
                {pkg.badgeNumber}
              </span>
              <span
                className={`font-label-caps text-label-caps uppercase tracking-widest ${
                  isDark
                    ? 'text-secondary-fixed font-semibold'
                    : 'text-on-surface-variant font-medium'
                }`}
              >
                {pkg.discipline}
              </span>
            </div>
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <h3
                className={`font-headline-lg text-headline-md md:text-headline-lg font-normal ${
                  isDark ? 'text-surface' : 'text-primary'
                }`}
              >
                {pkg.title}
              </h3>
              <span
                className={`font-display-hero text-3xl md:text-4xl font-semibold ${
                  isDark ? 'text-secondary-fixed' : 'text-secondary'
                }`}
              >
                {pkg.price}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className={`p-5 rounded-xl space-y-3 ${
                isDark
                  ? 'bg-surface/5 border border-secondary/30'
                  : 'bg-surface-container'
              }`}
            >
              <span
                className={`font-label-caps text-label-caps uppercase font-semibold tracking-wider flex items-center gap-2 ${
                  isDark ? 'text-secondary-fixed' : 'text-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-base">groups</span>
                Team &amp; Services
              </span>
              <ul
                className={`space-y-2.5 text-sm ${
                  isDark ? 'text-surface-bright' : 'text-on-surface'
                }`}
              >
                {pkg.team.map((item) => (
                  <li
                    key={item.text}
                    className={`flex items-center gap-2 ${
                      item.highlight && isDark ? 'text-secondary-fixed font-medium' : ''
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-base ${
                        isDark ? 'text-secondary-fixed' : 'text-secondary'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`p-5 rounded-xl space-y-3 ${
                isDark
                  ? 'bg-surface/5 border border-secondary/30'
                  : 'bg-surface-container'
              }`}
            >
              <span
                className={`font-label-caps text-label-caps uppercase font-semibold tracking-wider flex items-center gap-2 ${
                  isDark ? 'text-secondary-fixed' : 'text-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-base">redeem</span>
                Deliverables
              </span>
              <ul
                className={`space-y-2 text-sm ${
                  isDark ? 'text-surface-bright' : 'text-on-surface'
                }`}
              >
                {pkg.deliverables.map((item) => (
                  <li
                    key={item.text}
                    className={`flex items-start gap-2 ${
                      item.highlight && isDark ? 'text-secondary-fixed font-medium' : ''
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-base mt-0.5 ${
                        isDark ? 'text-secondary-fixed' : 'text-secondary'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onSelect(pkg.bookingValue)}
              className={`w-full sm:w-auto px-8 py-3.5 font-label-caps text-label-caps uppercase tracking-widest transition-colors duration-300 font-semibold text-center ${
                isDark
                  ? 'bg-secondary-fixed text-on-secondary-fixed hover:bg-surface-bright hover:text-primary shadow-lg'
                  : 'bg-primary text-on-primary hover:bg-secondary'
              }`}
            >
              {pkg.ctaLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PackagesPage() {
  useDocumentTitle('Wedding Packages & Investment | SHOTHOUSE');
  const navigate = useNavigate();

  const handleSelectPackage = (packageLabel) => {
    navigate(`/book?package=${encodeURIComponent(packageLabel)}&purpose=Wedding`);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Top Ambient Banner & Hero Intro */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-16 md:py-24">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-tertiary-fixed/20 blur-3xl pointer-events-none" />
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-surface-container border border-outline-variant/30">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary">
                Investment &amp; Collections
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            </div>
            <h1 className="font-display-hero text-headline-lg md:text-display-hero text-primary tracking-tight">
              A wedding lasts a day, but its memories last a lifetime.
            </h1>
            <div className="flex items-center justify-center gap-4 py-1">
              <span className="h-[1px] w-12 bg-secondary/40" />
              <div className="flex items-center gap-1 text-secondary">
                <span className="text-xs">◆</span>
                <span className="text-sm">✦</span>
                <span className="text-xs">◆</span>
              </div>
              <span className="h-[1px] w-12 bg-secondary/40" />
            </div>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-2.5 px-4 py-3 bg-surface rounded-lg shadow-sm">
                <span className="material-symbols-outlined text-secondary text-xl">bolt</span>
                <span className="font-label-caps text-label-caps text-on-surface uppercase font-medium">
                  Same-Day Raw Data
                </span>
              </div>
              <div className="flex items-center justify-center gap-2.5 px-4 py-3 bg-surface rounded-lg shadow-sm">
                <span className="material-symbols-outlined text-secondary text-xl">
                  calendar_month
                </span>
                <span className="font-label-caps text-label-caps text-on-surface uppercase font-medium">
                  30-Day Master Delivery
                </span>
              </div>
              <div className="flex items-center justify-center gap-2.5 px-4 py-3 bg-surface rounded-lg shadow-sm">
                <span className="material-symbols-outlined text-secondary text-xl">
                  auto_stories
                </span>
                <span className="font-label-caps text-label-caps text-on-surface uppercase font-medium">
                  Fine Art Hardbound Albums
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wedding Packages Overview Pricing Summary Cards */}
      <section id="packages" className="w-full py-16 bg-surface">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary font-semibold">
              Editorial Offerings
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary">Wedding Packages</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {WEDDING_PACKAGES.map((pkg) => {
              const isDark = pkg.theme === 'dark';
              const isMedium = pkg.theme === 'medium';

              return (
                <div
                  key={pkg.id}
                  id={pkg.id}
                  className={`flex flex-col justify-between rounded-xl p-8 transition-all duration-300 hover:-translate-y-1 relative group ${
                    isDark
                      ? 'bg-primary-container text-on-primary shadow-xl hover:shadow-2xl overflow-hidden border border-secondary/30'
                      : isMedium
                        ? 'bg-surface-container shadow-md hover:shadow-2xl border-2 border-secondary/40'
                        : 'bg-surface-container-low shadow-sm hover:shadow-xl border border-outline-variant/20'
                  }`}
                >
                  {isDark && (
                    <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/15 rounded-full blur-2xl pointer-events-none" />
                  )}

                  {pkg.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-secondary text-on-secondary rounded-full font-label-caps text-label-caps uppercase tracking-widest font-semibold shadow-sm text-[11px]">
                      Most Popular
                    </div>
                  )}

                  <div className={`space-y-6 ${isDark ? 'relative z-10' : pkg.popular ? 'pt-2' : ''}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-label-caps text-label-caps uppercase tracking-widest ${
                          isDark
                            ? 'text-secondary-fixed'
                            : isMedium
                              ? 'text-secondary font-semibold'
                              : 'text-on-surface-variant'
                        }`}
                      >
                        {pkg.number}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full font-label-caps text-label-caps uppercase font-semibold ${
                          isDark
                            ? 'bg-secondary text-on-secondary'
                            : isMedium
                              ? 'bg-secondary-container text-on-secondary-container'
                              : 'bg-surface-container text-secondary'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`font-headline-md text-headline-md font-normal ${
                          isDark ? 'text-surface' : 'text-primary'
                        }`}
                      >
                        {pkg.title}
                      </h3>
                      <div className="mt-4 flex items-baseline gap-1">
                        <span
                          className={`font-display-hero text-headline-lg font-semibold ${
                            isDark ? 'text-secondary-fixed' : 'text-primary'
                          }`}
                        >
                          {pkg.price}
                        </span>
                        <span
                          className={`font-label-caps text-label-caps uppercase ml-2 ${
                            isDark ? 'text-outline-variant' : 'text-on-surface-variant'
                          }`}
                        >
                          All Inclusive
                        </span>
                      </div>
                      <p
                        className={`mt-2 text-sm ${
                          isDark ? 'text-surface-dim' : 'text-on-surface-variant'
                        }`}
                      >
                        {pkg.tagline}
                      </p>
                    </div>

                    <div
                      className={`w-full h-px ${
                        isDark || isMedium ? 'bg-secondary/40' : 'bg-outline-variant/40'
                      }`}
                    />

                    <div className="space-y-3">
                      <span
                        className={`font-label-caps text-label-caps uppercase font-semibold tracking-wider block ${
                          isDark ? 'text-secondary-fixed' : 'text-secondary'
                        }`}
                      >
                        {pkg.sectionTitle}
                      </span>
                      <ul
                        className={`space-y-2.5 text-sm ${
                          isDark ? 'text-surface-bright' : 'text-on-surface'
                        }`}
                      >
                        {pkg.features.map((feat) => (
                          <li
                            key={feat.text}
                            className={`flex items-center gap-2.5 ${
                              isMedium ? 'font-medium' : ''
                            }`}
                          >
                            <span
                              className={`material-symbols-outlined text-base ${
                                isDark ? 'text-secondary-fixed' : 'text-secondary'
                              }`}
                            >
                              {feat.icon}
                            </span>
                            <span>{feat.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={`pt-6 space-y-2.5 ${isDark ? 'relative z-10' : ''}`}>
                    <button
                      type="button"
                      onClick={() => handleSelectPackage(pkg.bookingValue)}
                      className={`w-full py-3.5 text-center block font-label-caps text-label-caps uppercase tracking-widest transition-colors duration-300 font-semibold ${
                        isDark
                          ? 'bg-secondary-fixed text-on-secondary-fixed hover:bg-surface-bright hover:text-primary shadow-md'
                          : isMedium
                            ? 'bg-secondary text-on-secondary hover:bg-primary shadow-sm'
                            : 'bg-surface-container-highest text-primary hover:bg-primary hover:text-on-primary'
                      }`}
                    >
                      Select {pkg.title} Package →
                    </button>
                    <a
                      href="#comparison"
                      className={`w-full py-2 text-center block font-label-caps text-[11px] uppercase tracking-widest transition-colors ${
                        isDark
                          ? 'text-secondary-fixed/80 hover:text-white'
                          : 'text-on-surface-variant hover:text-secondary'
                      }`}
                    >
                      Compare Deliverables ↓
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT PACKAGES */}
      <section
        id="engagement-packages"
        className="w-full py-16 bg-surface-container-low border-y border-outline-variant/30"
      >
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-block px-5 py-1.5 rounded-full bg-secondary text-on-secondary font-label-caps text-label-caps uppercase tracking-widest font-semibold">
              Engagement Photography &amp; Videography
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary">Engagement Packages</h2>
            <p className="font-quote-italic text-quote-italic text-secondary italic">
              Your Engagement, Our Cinematic Touch.
            </p>
          </div>

          {ENGAGEMENT_PACKAGES.map((pkg) => (
            <PackageShowcaseBlock key={pkg.id} pkg={pkg} onSelect={handleSelectPackage} />
          ))}

          {/* Common Benefits Strip */}
          <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-sm border border-outline-variant/20 space-y-6">
            <div className="text-center">
              <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-caps text-label-caps uppercase tracking-widest font-semibold">
                Common Benefits
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: 'photo_camera', text: 'Professional Photography & Videography' },
                { icon: 'auto_stories', text: 'High-Quality Album Printing' },
                { icon: 'movie', text: 'Professionally Edited Engagement Film' },
                { icon: 'favorite', text: 'Complete Digital Memories' },
              ].map((benefit) => (
                <div
                  key={benefit.text}
                  className="flex items-center gap-3 p-4 bg-surface-container-low rounded-xl"
                >
                  <span className="material-symbols-outlined text-secondary text-2xl shrink-0">
                    {benefit.icon}
                  </span>
                  <span className="font-body-sm text-sm text-on-surface font-medium">
                    {benefit.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRE-WEDDING PACKAGES */}
      <section
        id="pre-wedding-packages"
        className="w-full py-16 bg-surface border-b border-outline-variant/30"
      >
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-block px-5 py-1.5 rounded-full bg-secondary text-on-secondary font-label-caps text-label-caps uppercase tracking-widest font-semibold">
              Pre-Wedding Photography &amp; Cinematography
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Pre-Wedding Packages
            </h2>
            <p className="font-quote-italic text-quote-italic text-secondary italic">
              Your Love Story, Our Cinematic Creation.
            </p>
          </div>

          {PREWEDDING_PACKAGES.map((pkg) => (
            <PackageShowcaseBlock key={pkg.id} pkg={pkg} onSelect={handleSelectPackage} />
          ))}

          {/* Our Promise Strip */}
          <div className="bg-surface-container-low rounded-2xl p-6 md:p-8 shadow-sm border border-outline-variant/20 space-y-6">
            <div className="text-center space-y-2">
              <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-caps text-label-caps uppercase tracking-widest font-semibold">
                Our Promise
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                SHOT HOUSE WEDDINGS —{' '}
                <span className="italic font-quote-italic text-secondary font-normal">
                  Your Love Story, Our Cinematic Creation.
                </span>
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: 'photo_camera', text: 'Photography' },
                { icon: 'videocam', text: 'Cinematography' },
                { icon: 'flight', text: 'Drone' },
                { icon: 'theaters', text: 'Cinematic Films' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 p-4 bg-surface rounded-xl">
                  <span className="material-symbols-outlined text-secondary text-2xl shrink-0">
                    {item.icon}
                  </span>
                  <span className="font-body-sm text-sm text-on-surface font-medium">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR DELIVERY PROMISE */}
      <section className="w-full py-20 bg-surface-container-low">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <div className="inline-block px-5 py-1.5 rounded-full bg-secondary text-on-secondary font-label-caps text-label-caps uppercase tracking-widest font-semibold">
              Our Delivery Promise
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Uncompromising Discipline
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We treat your timelines with the same prestige and rigor as our optical craft.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface p-8 rounded-xl shadow-sm space-y-5 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">bolt</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                Same-Day Photo Data
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant font-light">
                Wedding photo data delivered on the same day the wedding celebrations conclude,
                directly to your storage unit or hard drive.
              </p>
              <div className="pt-2">
                <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                  Instant Security Handover
                </span>
              </div>
            </div>

            <div className="bg-surface p-8 rounded-xl shadow-sm space-y-5 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">calendar_today</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                Delivery Within 30 Days
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant font-light">
                Edited photographs, designed albums and complete final wedding films delivered within
                30 days without post-production delays.
              </p>
              <div className="pt-2">
                <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                  Prompt Archival Fulfillment
                </span>
              </div>
            </div>

            <div className="bg-surface p-8 rounded-xl shadow-sm space-y-5 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">cloud_download</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary">
                Online Photo Gallery
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant font-light">
                A shareable high-speed private gallery link to view, access, and download
                high-resolution photographs straight to your phone.
              </p>
              <div className="pt-2">
                <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold">
                  Global Family Access
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGE COMPARISON TABLE */}
      <section id="comparison" className="w-full py-20 bg-surface">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin">
          <div className="max-w-2xl mx-auto text-center mb-14 space-y-3">
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary font-semibold">
              Side-By-Side Evaluation
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary">Package Comparison</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Review exact crew deployment and deliverables across all three collections.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl shadow-sm bg-surface-container-low p-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th className="p-6 font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                    Deliverable / Crew
                  </th>
                  <th className="p-6 font-headline-sm text-headline-sm text-primary">
                    CLASSIC{' '}
                    <span className="block font-body-sm text-body-sm text-secondary font-medium">
                      ₹20,000
                    </span>
                  </th>
                  <th className="p-6 font-headline-sm text-headline-sm text-primary bg-surface-container">
                    PREMIUM{' '}
                    <span className="block font-body-sm text-body-sm text-secondary font-medium">
                      ₹40,000
                    </span>
                  </th>
                  <th className="p-6 font-headline-sm text-headline-sm text-primary">
                    LUXURY CINEMATIC{' '}
                    <span className="block font-body-sm text-body-sm text-secondary font-medium">
                      ₹80,000
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 font-body-md text-body-md">
                {PACKAGE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.label}>
                    <td className="p-5 font-medium text-primary">{row.label}</td>
                    <td
                      className={`p-5 ${
                        row.classic === '—' ? 'text-outline-variant' : 'text-on-surface-variant'
                      }`}
                    >
                      {row.classic}
                    </td>
                    <td
                      className={`p-5 bg-surface-container ${
                        row.premium === '—'
                          ? 'text-outline-variant'
                          : row.highlightPremium
                            ? 'text-secondary font-medium'
                            : 'text-on-surface font-medium'
                      }`}
                    >
                      {row.premium}
                    </td>
                    <td
                      className={`p-5 ${
                        row.highlightLuxury
                          ? 'text-secondary font-semibold'
                          : 'text-primary font-semibold'
                      }`}
                    >
                      {row.luxury}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="p-5 font-label-caps text-label-caps uppercase text-on-surface-variant">
                    Reserve Collection
                  </td>
                  <td className="p-5">
                    <button
                      type="button"
                      onClick={() => handleSelectPackage('Classic Wedding (₹20,000)')}
                      className="px-4 py-2.5 bg-primary text-on-primary font-label-caps text-[11px] uppercase tracking-widest hover:bg-secondary transition-colors"
                    >
                      Select Classic
                    </button>
                  </td>
                  <td className="p-5 bg-surface-container">
                    <button
                      type="button"
                      onClick={() => handleSelectPackage('Premium Wedding (₹40,000)')}
                      className="px-4 py-2.5 bg-secondary text-on-secondary font-label-caps text-[11px] uppercase tracking-widest hover:bg-primary transition-colors"
                    >
                      Select Premium
                    </button>
                  </td>
                  <td className="p-5">
                    <button
                      type="button"
                      onClick={() => handleSelectPackage('Luxury Cinematic Wedding (₹80,000)')}
                      className="px-4 py-2.5 bg-primary text-on-primary font-label-caps text-[11px] uppercase tracking-widest hover:bg-secondary transition-colors"
                    >
                      Select Luxury
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CLOSING BOOKING BANNER */}
      <section
        id="contact"
        className="w-full py-20 bg-primary-container text-on-primary relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-80 pointer-events-none" />
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin text-center relative z-10 space-y-8">
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-secondary-fixed/10 p-2 flex items-center justify-center">
              <img
                alt="SHOTHOUSE Crest"
                className="w-full h-full object-contain rounded"
                src={CONTACT_INFO.logoSrc}
              />
            </div>
            <span className="font-label-caps text-label-caps uppercase tracking-widest text-secondary-fixed font-semibold">
              SHOTHOUSE
            </span>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="font-display-hero text-headline-lg md:text-display-hero text-surface">
              Your Story. Our Frames.
              <br />
              <span className="italic font-quote-italic text-secondary-fixed">
                Forever Memories.
              </span>
            </h2>
            <p className="font-body-lg text-body-lg text-surface-dim max-w-xl mx-auto font-light">
              Dates for upcoming wedding seasons and professional shoots are strictly reserved on a
              first-confirmed schedule. Reach out via Instagram DM or schedule a consultation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 pt-4">
            {CONTACT_INFO.instagramAccounts.map((insta) => (
              <a
                key={insta.id}
                className="w-full sm:w-auto px-7 py-4 bg-secondary-fixed text-on-secondary-fixed font-label-caps text-label-caps uppercase tracking-widest font-semibold hover:bg-surface-bright hover:text-primary transition-colors duration-300 shadow-lg inline-flex items-center justify-center gap-2"
                href={insta.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                <span>
                  {insta.label}: {insta.handle}
                </span>
              </a>
            ))}
            <Link
              to="/book"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-secondary text-surface-bright font-label-caps text-label-caps uppercase tracking-widest hover:bg-surface-container-highest/20 transition-colors duration-300 inline-flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-lg">calendar_month</span>
              <span>Schedule Consultation</span>
            </Link>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-on-surface-variant font-label-caps text-label-caps uppercase tracking-wider">
            <span className="text-surface-dim">Editorial Photography</span>
            <span className="text-secondary">•</span>
            <span className="text-surface-dim">Cinema Films</span>
            <span className="text-secondary">•</span>
            <span className="text-surface-dim">Worldwide Commissions</span>
          </div>
        </div>
      </section>
    </div>
  );
}
