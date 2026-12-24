import { useState, useEffect } from 'react';
import { bookingService } from '../services/bookingService';
import { CONTACT_INFO } from '../utils/constants';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { validateBookingFields, getLocalDateISO } from '../utils/bookingValidation';

const INITIAL_FORM = {
  clientName: '',
  startDate: '',
  eventLocation: '',
  phone: '',
  email: '',
  notes: '',
};

export default function ServiceOrderDrawer({ service, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useModalBehavior(Boolean(service), onClose);

  useEffect(() => {
    if (!service) return;
    setForm(INITIAL_FORM);
    setErrors({});
    setApiError('');
    setConfirmation(null);
  }, [service]);

  if (!service) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) setApiError('');
  };

  const todayISO = getLocalDateISO();

  const validate = () => {
    const nextErrors = validateBookingFields(form, {
      requireFutureDate: true,
      clientNameMessage: 'Please enter client or production house name.',
      locationMessage: 'Please enter city or shooting location.',
      startDateMessage: 'Please select a shoot start date.',
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setApiError('');
    try {
      const response = await bookingService.createBooking({
        bookingType: 'service_order',
        clientName: form.clientName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        purpose: service.purposeValue || service.title,
        selectedPackage: `${service.title} — Bespoke Consultation`,
        eventLocation: form.eventLocation.trim(),
        startDate: form.startDate,
        notes: form.notes.trim(),
      });
      setConfirmation({ ...response.data, sheetSync: response.sheetSync });
    } catch (err) {
      if (err.errors) {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      setApiError(err.message || 'Could not submit your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="orderDrawer"
      role="dialog"
      aria-modal="true"
      aria-label={`Order ${service.title}`}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        id="drawerBackdrop"
        onClick={onClose}
        className="absolute inset-0 bg-primary/40 backdrop-blur-sm transition-opacity duration-300"
      />

      <div className="relative w-full max-w-lg bg-surface h-full shadow-2xl z-10 flex flex-col justify-between overflow-y-auto">
        <div className="p-space-md md:p-space-lg bg-surface-container-low flex items-start justify-between">
          <div className="space-y-1">
            <span className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
              Instant Reservation
            </span>
            <h3 className="font-headline-sm text-headline-sm text-primary">{service.title}</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">{service.tagline}</p>
          </div>
          <button
            type="button"
            aria-label="Close Order Form"
            onClick={onClose}
            className="p-2 text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        <div className="p-space-md md:p-space-lg space-y-space-md flex-1">
          <div className="p-space-sm bg-surface-container space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label-caps text-label-caps uppercase text-outline">
                Selected Service
              </span>
              <span className="font-headline-sm text-base text-primary">Bespoke Consultation</span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {service.summaryDeliverables}
            </p>
          </div>

          {!confirmation ? (
            <form id="orderForm" onSubmit={handleSubmit} className="space-y-space-sm" noValidate>
              {apiError && (
                <div className="p-3 bg-error-container text-on-error-container text-sm rounded">
                  {apiError}
                </div>
              )}

              <div className="space-y-1">
                <label className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
                  Client or Production House *
                </label>
                <input
                  name="clientName"
                  value={form.clientName}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g. Aarav Sen / Dharma Studio"
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-secondary transition-colors"
                />
                {errors.clientName && <p className="text-xs text-error">{errors.clientName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs">
                <div className="space-y-1">
                  <label className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
                    Shoot / Start Date *
                  </label>
                  <input
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    min={todayISO}
                    type="date"
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-secondary transition-colors"
                  />
                  {errors.startDate && <p className="text-xs text-error">{errors.startDate}</p>}
                </div>

                <div className="space-y-1">
                  <label className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
                    City / Location *
                  </label>
                  <input
                    name="eventLocation"
                    value={form.eventLocation}
                    onChange={handleChange}
                    type="text"
                    placeholder="e.g. Mumbai, Film City"
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-secondary transition-colors"
                  />
                  {errors.eventLocation && (
                    <p className="text-xs text-error">{errors.eventLocation}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs">
                <div className="space-y-1">
                  <label className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
                    Phone / WhatsApp *
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    type="tel"
                    placeholder="+91 78230 51181"
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-secondary transition-colors"
                  />
                  {errors.phone && <p className="text-xs text-error">{errors.phone}</p>}
                </div>

                <div className="space-y-1">
                  <label className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
                    Email Address *
                  </label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="contact@domain.com"
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-secondary transition-colors"
                  />
                  {errors.email && <p className="text-xs text-error">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-label-caps text-label-caps uppercase text-secondary tracking-widest block">
                  Project Brief / Script Notes
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Tell us about the treatment, schedule days, or production requirements..."
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 p-4 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-secondary transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-4 bg-primary text-on-primary font-label-caps text-label-caps uppercase py-4 tracking-[0.2em] transition-all duration-300 hover:bg-secondary cursor-pointer shadow-lg flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <span>{submitting ? 'Reserving Date...' : 'Lock My Date • Confirm Order'}</span>
                <span className="material-symbols-outlined text-[18px]">verified</span>
              </button>
            </form>
          ) : (
            <div
              id="orderConfirmationSuccess"
              className="p-space-md bg-secondary-container text-on-secondary-container text-center space-y-space-xs mt-space-sm rounded-lg"
            >
              <span className="material-symbols-outlined text-[36px] text-secondary">task_alt</span>
              <h4 className="font-headline-sm text-headline-sm text-on-secondary-container">
                Date Reserved • Order Confirmed
              </h4>
              <p className="font-label-caps text-xs uppercase tracking-widest text-secondary">
                Reference: {confirmation.referenceCode}
              </p>
              <p className="font-body-sm text-body-sm text-on-secondary-container">
                Thank you, {confirmation.clientName}. Our Senior Concierge has logged your{' '}
                {confirmation.purpose} request for {confirmation.startDate} and will reach out via
                WhatsApp and email within 2 hours.
              </p>
              {confirmation.sheetSync?.configured && !confirmation.sheetSync?.synced && (
                <p
                  role="status"
                  className="text-xs text-on-error-container bg-error-container/80 rounded px-3 py-2"
                >
                  Saved locally, but automatic sheet sync could not confirm delivery. Please also
                  reach us on WhatsApp or Call Now.
                </p>
              )}
              <button
                type="button"
                onClick={onClose}
                className="mt-3 inline-block bg-primary text-on-primary font-label-caps text-label-caps uppercase px-5 py-2.5 tracking-wider hover:bg-secondary transition-colors"
              >
                Return to Catalogue
              </button>
            </div>
          )}
        </div>

        <div className="p-space-sm bg-surface-container-high text-center">
          <p className="font-label-caps text-[11px] text-outline uppercase tracking-wider">
            Direct atelier contact:{' '}
            <a href={CONTACT_INFO.emailHref} className="hover:text-secondary transition-colors">
              {CONTACT_INFO.email}
            </a>{' '}
            •{' '}
            <a href={CONTACT_INFO.phoneHref} className="hover:text-secondary transition-colors">
              {CONTACT_INFO.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
