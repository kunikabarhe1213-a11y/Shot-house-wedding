import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { SERVICES_LIST } from '../data/stitchData';
import ServiceOrderDrawer from '../components/ServiceOrderDrawer';
import ReelLightboxModal from '../components/ReelLightboxModal';
import OptimizedImage from '../components/OptimizedImage';

export default function ServicesPage() {
  useDocumentTitle('Services & Cinema Repertoire | SHOTHOUSE WEDDINGS');

  const [selectedService, setSelectedService] = useState(null);
  const [activeReel, setActiveReel] = useState(null);
  const [activeAnchor, setActiveAnchor] = useState('short-films');

  const scrollToSection = (id) => {
    setActiveAnchor(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* Page Editorial Introduction Section */}
      <section className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin pt-space-lg pb-space-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-lg">
          <div className="max-w-2xl space-y-space-xs">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-[0.2em] block">
              Film &amp; Production Atelier
            </span>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Our Services
            </h1>
          </div>

          <div className="flex items-center gap-space-lg pt-4 md:pt-0">
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md text-primary leading-none">
                04
              </span>
              <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider mt-1">
                Disciplines
              </span>
            </div>
            <div className="w-[1px] h-10 bg-outline-variant/60" />
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md text-secondary leading-none">
                4K
              </span>
              <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider mt-1">
                Celluloid Raw
              </span>
            </div>
            <div className="w-[1px] h-10 bg-outline-variant/60" />
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md text-primary leading-none">
                30d
              </span>
              <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider mt-1">
                Master Vault
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Bar (Smooth Anchor Navigation) */}
        <div className="w-full overflow-x-auto no-scrollbar py-space-sm -mx-margin-mobile md:mx-0 px-margin-mobile md:px-0">
          <div className="flex items-center gap-space-xs min-w-max">
            {SERVICES_LIST.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => scrollToSection(svc.id)}
                className={`px-5 py-2.5 font-label-caps text-label-caps uppercase tracking-wider transition-all duration-300 ${
                  activeAnchor === svc.id
                    ? 'bg-primary text-on-primary hover:bg-secondary'
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high hover:text-primary'
                }`}
              >
                {svc.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Repertoire Showcase Section */}
      <section className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin space-y-space-xl pb-space-xl">
        {SERVICES_LIST.map((svc) => (
          <article
            key={svc.id}
            id={svc.id}
            className="scroll-mt-28 bg-surface-container-low p-space-md md:p-space-lg transition-shadow duration-500 hover:shadow-xl relative overflow-hidden group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
              {/* Content Column */}
              <div
                className={`lg:col-span-7 flex flex-col justify-between space-y-space-md ${
                  svc.reelFirst ? 'order-1 lg:order-2' : ''
                }`}
              >
                <div className="space-y-space-xs">
                  <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
                    {svc.tagline}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                    {svc.title}
                  </h2>
                </div>

                {/* Deliverables Bento Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm bg-surface-container p-space-md">
                  {svc.bento.map((cell) => (
                    <div key={cell.title} className="space-y-1">
                      <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[16px]">{cell.icon}</span>
                        {cell.title}
                      </span>
                      <p className="font-body-sm text-body-sm text-on-surface">{cell.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Booking Trigger */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-space-md pt-2">
                  <Link
                    to={`/book?purpose=${encodeURIComponent(svc.purposeValue)}`}
                    className="inline-flex items-center justify-center px-6 py-4 bg-surface-container text-on-surface font-label-caps text-label-caps uppercase tracking-wider hover:bg-surface-container-high transition-colors"
                  >
                    Open Full Booking Page
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedService(svc)}
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label-caps text-label-caps uppercase px-8 py-4 tracking-[0.18em] transition-all duration-300 hover:bg-secondary shadow-md cursor-pointer group-hover:translate-x-1"
                  >
                    <span>{svc.ctaLabel}</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </div>

              {/* 9:16 Vertical Video Reel Thumbnail Showcase */}
              <div
                className={`lg:col-span-5 flex justify-center ${
                  svc.reelFirst ? 'order-2 lg:order-1' : ''
                }`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setActiveReel({
                      ...svc.reel,
                      purposeValue: svc.purposeValue,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveReel({ ...svc.reel, purposeValue: svc.purposeValue });
                    }
                  }}
                  className="relative w-full max-w-[340px] aspect-[9/16] bg-surface-container-high overflow-hidden shadow-2xl group/reel cursor-pointer"
                >
                  <OptimizedImage
                    src={svc.reel.image}
                    alt={svc.reel.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/reel:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-on-primary">
                    <span className="bg-primary/70 backdrop-blur-md px-2.5 py-1 font-label-caps text-[10px] uppercase tracking-widest">
                      {svc.reel.number}
                    </span>
                    <span className="flex items-center gap-1 font-label-caps text-[11px] bg-primary/60 backdrop-blur-md px-2 py-0.5">
                      <span className="material-symbols-outlined text-[14px]">timer</span>{' '}
                      {svc.reel.duration}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-surface/90 backdrop-blur-md flex items-center justify-center shadow-lg transition-transform duration-300 group-hover/reel:scale-110">
                      <span className="material-symbols-outlined text-secondary text-[32px] ml-1">
                        play_arrow
                      </span>
                    </div>
                  </div>

                  <div className="absolute bottom-5 inset-x-5 text-on-primary">
                    <span className="font-label-caps text-label-caps uppercase text-secondary-fixed tracking-widest block mb-0.5">
                      {svc.reel.category}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-on-primary leading-tight">
                      {svc.reel.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-surface-container-low opacity-90">
                      {svc.reel.sub}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Editorial Delivery Promise Banner */}
      <section className="w-full bg-primary text-on-primary py-space-xl my-space-lg">
        <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            <div className="space-y-space-xs">
              <span className="font-label-caps text-label-caps uppercase text-secondary-fixed tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                Promise 01
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-primary">
                Next-Day Raw Mirroring
              </h3>
              <p className="font-body-sm text-body-sm text-on-primary/70">
                Within 24 hours of wrap, all primary camera digital negatives are transferred onto
                triple-redundant offsite cold cloud storage to ensure your memories are irrevocably
                safe.
              </p>
            </div>

            <div className="space-y-space-xs">
              <span className="font-label-caps text-label-caps uppercase text-secondary-fixed tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                Promise 02
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-primary">
                30-Day Master Delivery
              </h3>
              <p className="font-body-sm text-body-sm text-on-primary/70">
                No endless multi-month waits. Your complete cinematic feature cut and color-graded
                photo archive are ready within 30 days of the celebratory finale.
              </p>
            </div>

            <div className="space-y-space-xs">
              <span className="font-label-caps text-label-caps uppercase text-secondary-fixed tracking-widest flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                Promise 03
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-primary">
                Museum Archival Integrity
              </h3>
              <p className="font-body-sm text-body-sm text-on-primary/70">
                Every printed volume is pressed on acid-free cotton paper with archival pigment inks
                rated to withstand 100+ years without fade or pigment drift.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServiceOrderDrawer service={selectedService} onClose={() => setSelectedService(null)} />
      <ReelLightboxModal reel={activeReel} onClose={() => setActiveReel(null)} />
    </div>
  );
}
