import { useModalBehavior } from '../hooks/useModalBehavior';

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: 'SHOTHOUSE WEDDINGS LLP respects the privacy of every couple and family we document. Contact details, celebration dates, and private gallery links submitted through our booking atelier are used solely for producer consultation and archival fulfillment.',
  },
  terms: {
    title: 'Terms of Commission',
    body: 'Wedding and cinema dates are reserved strictly on a first-confirmed schedule upon receipt of the commission retainer. Same-day raw photo data handover and 30-day master archival delivery apply to all standard wedding packages.',
  },
  archival: {
    title: 'Archival Rights',
    body: 'All photographs, 35mm cinema reels, and heirloom albums delivered under SHOTHOUSE WEDDINGS commissions include personal archival printing and family sharing rights. Commercial syndication requires written atelier clearance.',
  },
};

export default function LegalModal({ topic, onClose }) {
  useModalBehavior(Boolean(topic && LEGAL_CONTENT[topic]), onClose);

  if (!topic || !LEGAL_CONTENT[topic]) return null;
  const content = LEGAL_CONTENT[topic];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg bg-surface rounded-2xl p-8 shadow-2xl border border-outline-variant/30 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
              SHOTHOUSE WEDDINGS LLP
            </span>
            <h3 className="font-headline-md text-headline-sm text-primary mt-1">{content.title}</h3>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          {content.body}
        </p>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
