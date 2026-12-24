import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../utils/constants';
import LegalModal from './LegalModal';

export default function Footer() {
  const [legalTopic, setLegalTopic] = useState(null);

  return (
    <>
      <footer className="w-full bg-surface-container-low border-t border-outline-variant/20">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin pt-space-xl pb-space-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-space-lg">
            {/* Brand Column */}
            <div className="space-y-space-sm">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-16 h-16 rounded-xl bg-primary p-2 flex items-center justify-center shadow-sm shrink-0">
                  <img
                    alt="SHOTHOUSE WEDDINGS Logo"
                    className="w-full h-full object-contain"
                    src={CONTACT_INFO.logoSrc}
                  />
                </div>
                <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold group-hover:text-primary transition-colors">
                  {CONTACT_INFO.shortBrand}
                </span>
              </Link>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
                Preserving the transcendent elegance and quiet intimacy of profound unions worldwide.
                Museum-grade wedding cinema and fine art stills.
              </p>
              <div className="pt-space-xs">
                <Link
                  to="/book"
                  className="font-label-caps text-label-caps uppercase text-secondary tracking-widest font-semibold hover:text-primary transition-colors"
                >
                  Worldwide Commissions
                </Link>
              </div>
            </div>

            {/* Ateliers Column */}
            <div className="space-y-space-sm">
              <h3 className="font-label-caps text-label-caps uppercase text-on-surface tracking-widest">
                Ateliers
              </h3>
              <div className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
                {CONTACT_INFO.ateliers.map((atelier) => (
                  <div key={atelier.city}>
                    <p className="font-medium text-on-surface">{atelier.city}</p>
                    <p>{atelier.address}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Concierge Column */}
            <div className="space-y-space-sm">
              <h3 className="font-label-caps text-label-caps uppercase text-on-surface tracking-widest">
                Concierge
              </h3>
              <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
                <li>
                  <a
                    className="hover:text-secondary transition-colors"
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Direct WhatsApp Concierge
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-secondary transition-colors"
                    href={CONTACT_INFO.emailHref}
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li>
                  <a className="hover:text-secondary transition-colors" href={CONTACT_INFO.phoneHref}>
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <Link className="hover:text-secondary transition-colors" to="/book">
                    Private Preview Salons
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-secondary transition-colors" to="/packages">
                    Archival Folio Orders
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social & Press Column */}
            <div className="space-y-space-sm">
              <h3 className="font-label-caps text-label-caps uppercase text-on-surface tracking-widest">
                Social &amp; Press
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Follow our rolling film dispatches and private celebrations.
              </p>
              <div className="pt-1">
                <a
                  className="font-label-caps text-label-caps uppercase text-on-surface hover:text-secondary transition-colors tracking-widest"
                  href={CONTACT_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram {CONTACT_INFO.instagramHandle}
                </a>
              </div>
              <div className="pt-1">
                <a
                  className="font-label-caps text-label-caps uppercase text-on-surface hover:text-secondary transition-colors tracking-widest"
                  href={CONTACT_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook · SHOTHOUSE WEDDINGS
                </a>
              </div>
              <div className="pt-2">
                <Link
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-secondary transition-colors tracking-widest"
                  to="/#testimonials"
                >
                  Vogue &amp; Harper&apos;s Featured
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-space-md border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-on-surface-variant">
            <p className="text-center md:text-left">
              © 2025 SHOTHOUSE WEDDINGS LLP. All archival rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-space-md font-label-caps text-label-caps uppercase tracking-wider">
              <button
                type="button"
                onClick={() => setLegalTopic('privacy')}
                className="hover:text-secondary transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalTopic('terms')}
                className="hover:text-secondary transition-colors"
              >
                Terms of Commission
              </button>
              <button
                type="button"
                onClick={() => setLegalTopic('archival')}
                className="hover:text-secondary transition-colors"
              >
                Archival Rights
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </>
  );
}
