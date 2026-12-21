const PACKAGES_CATALOG = {
  wedding: [
    { id: 'classic-wedding', name: 'CLASSIC', price: '₹20,000', tag: 'Essence Coverage' },
    { id: 'premium-wedding', name: 'PREMIUM', price: '₹40,000', tag: 'Candid & Traditional', popular: true },
    { id: 'luxury-cinematic', name: 'LUXURY CINEMATIC', price: '₹80,000', tag: 'Signature Experience' },
  ],
  engagement: [
    { id: 'classic-engagement', name: 'Classic Engagement', price: '₹15,000/-', tag: 'Photography | Videography' },
    { id: 'premium-engagement', name: 'PREMIUM ENGAGEMENT', price: '₹25,000/-', tag: 'Cinematic & Candid' },
  ],
  preWedding: [
    { id: 'premium-prewedding', name: 'PREMIUM PRE-WEDDING', price: '₹80,000/-', tag: 'Photography | 4K Cinema | Drone' },
    { id: 'luxury-prewedding', name: 'LUXURY PRE-WEDDING', price: '₹1,50,000/-', tag: 'Official Song & Cinema' },
  ],
};

const SERVICES_CATALOG = [
  { id: 'short-films', title: 'Short Films', subtitle: 'Narrative Cinema & Festival Shorts' },
  { id: 'documentaries', title: 'Documentaries', subtitle: 'Observational & Heritage Non-Fiction' },
  { id: 'commercial-advertisements', title: 'Commercial Advertisements', subtitle: 'Luxury Brand Campaigns' },
  { id: 'feature-films', title: 'Feature Films', subtitle: 'Theatrical & OTT Feature Productions' },
];

export const catalogController = {
  getPackages(_req, res) {
    res.json({ success: true, data: PACKAGES_CATALOG });
  },
  getServices(_req, res) {
    res.json({ success: true, data: SERVICES_CATALOG });
  },
};
