import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { bookingService } from '../services/bookingService';
import { BOOKING_PURPOSES, PACKAGE_OPTIONS, CONTACT_INFO } from '../utils/constants';
import { validateBookingFields, getLocalDateISO } from '../utils/bookingValidation';

const INITIAL_STATE = {
  clientName: '',
  partnerName: '',
  phone: '',
  email: '',
  purpose: 'Wedding',
  selectedPackage: PACKAGE_OPTIONS[0],
  eventLocation: '',
  startDate: '',
  endDate: '',
  notes: '',
};

export default function BookYourDatePage() {
  useDocumentTitle('Book Your Date — Reserve Your Celebration | SHOTHOUSE');
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    const pkgParam = searchParams.get('package');
    const purposeParam = searchParams.get('purpose');

    setForm((prev) => ({
      ...prev,
      ...(pkgParam ? { selectedPackage: pkgParam } : {}),
      ...(purposeParam && BOOKING_PURPOSES.includes(purposeParam)
        ? { purpose: purposeParam }
        : {}),
    }));
  }, [searchParams]);

  const todayISO = getLocalDateISO();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) setApiError('');
  };

  const handlePurposeSelect = (purpose) => {
    setForm((prev) => ({ ...prev, purpose }));
    if (errors.purpose) {
      setErrors((prev) => ({ ...prev, purpose: '' }));
    }
  };

  const validate = () => {
    const nextErrors = validateBookingFields(form, { requireFutureDate: true });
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
        bookingType: 'date_reservation',
        clientName: form.clientName.trim(),
        partnerName: form.partnerName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        purpose: form.purpose,
        selectedPackage: form.selectedPackage,
        eventLocation: form.eventLocation.trim(),
        startDate: form.startDate,
        endDate: form.endDate,
        notes: form.notes.trim(),
      });
      setConfirmation({ ...response.data, sheetSync: response.sheetSync });
    } catch (err) {
      if (err.errors) {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      setApiError(err.message || 'Unable to submit booking. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setErrors({});
    setApiError('');
    setConfirmation(null);
  };

  const packageSelectOptions = PACKAGE_OPTIONS.includes(form.selectedPackage)
    ? PACKAGE_OPTIONS
    : [form.selectedPackage, ...PACKAGE_OPTIONS];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Intro */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-16 md:py-24 border-b border-outline-variant/20">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-surface-container border border-outline-variant/30">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary">
                Booking Desk
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            </div>
            <h1 className="font-display-hero text-headline-lg md:text-display-hero text-primary text-balance">
              Reserve Your Celebration Dates.
            </h1>
          </div>
        </div>
      </section>

      {/* Main Split: Sequential Booking Entry Form & Direct Concierge */}
      <section id="booking-form" className="w-full py-16 md:py-24 bg-surface">
        <div className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 7 Columns: Sequential Entry Form */}
            <div className="lg:col-span-7 bg-surface-container-low rounded-2xl p-8 md:p-12 shadow-sm border border-outline-variant/20 space-y-8">
              <div className="space-y-2">
                <span className="font-label-caps text-label-caps uppercase text-secondary">
                  Date Reservation
                </span>
                <h2 className="font-headline-md text-headline-md text-primary">
                  Booking Entry Form
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Follow the step-by-step entry sequence below. Our producer will confirm
                  availability within 2 hours.
                </p>
              </div>

              {!confirmation ? (
                <form id="book-date-form" onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {apiError && (
                    <div
                      role="alert"
                      className="p-4 rounded-lg bg-error-container text-on-error-container text-sm font-medium"
                    >
                      {apiError}
                    </div>
                  )}

                  {/* Step 01: Couple Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="client-name"
                        className="font-label-caps text-label-caps uppercase text-on-surface block"
                      >
                        <span className="text-secondary mr-2 tabular-nums">01.</span> Your Full Name
                        *
                      </label>
                      <input
                        id="client-name"
                        name="clientName"
                        type="text"
                        value={form.clientName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      />
                      {errors.clientName && (
                        <p className="text-xs text-error">{errors.clientName}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="partner-name"
                        className="font-label-caps text-label-caps uppercase text-on-surface block"
                      >
                        Partner / Brand Name
                      </label>
                      <input
                        id="partner-name"
                        name="partnerName"
                        type="text"
                        value={form.partnerName}
                        onChange={handleChange}
                        placeholder="Partner name (for couples)"
                        className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      />
                    </div>
                  </div>

                  {/* Step 02: Contact Information */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="client-phone"
                        className="font-label-caps text-label-caps uppercase text-on-surface block"
                      >
                        <span className="text-secondary mr-2 tabular-nums">02.</span> Phone /
                        WhatsApp *
                      </label>
                      <input
                        id="client-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 78230 51181"
                        required
                        className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors tabular-nums"
                      />
                      {errors.phone && <p className="text-xs text-error">{errors.phone}</p>}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="client-email"
                        className="font-label-caps text-label-caps uppercase text-on-surface block"
                      >
                        Email Address *
                      </label>
                      <input
                        id="client-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      />
                      {errors.email && <p className="text-xs text-error">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Step 03: Purpose Chips */}
                  <div className="space-y-3">
                    <span className="font-label-caps text-label-caps uppercase text-on-surface block">
                      <span className="text-secondary mr-2 tabular-nums">03.</span> Purpose *
                    </span>
                    <div id="category-chips" className="flex flex-wrap gap-2.5">
                      {BOOKING_PURPOSES.map((purpose) => {
                        const active = form.purpose === purpose;
                        return (
                          <button
                            key={purpose}
                            type="button"
                            onClick={() => handlePurposeSelect(purpose)}
                            className={`px-4 py-2 rounded-full font-label-caps text-label-caps uppercase transition-colors ${
                              active
                                ? 'bg-primary text-on-primary'
                                : 'bg-surface text-on-surface-variant border border-outline-variant/50 hover:border-secondary'
                            }`}
                          >
                            {purpose}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 04: Selected Package & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="selected-package"
                        className="font-label-caps text-label-caps uppercase text-on-surface block"
                      >
                        <span className="text-secondary mr-2 tabular-nums">04.</span> Selected
                        Package
                      </label>
                      <select
                        id="selected-package"
                        name="selectedPackage"
                        value={form.selectedPackage}
                        onChange={handleChange}
                        className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      >
                        {packageSelectOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <Link
                        to="/packages"
                        className="inline-block text-xs text-secondary hover:underline"
                      >
                        Compare all wedding packages →
                      </Link>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="event-location"
                        className="font-label-caps text-label-caps uppercase text-on-surface block"
                      >
                        <span className="text-secondary mr-2 tabular-nums">05.</span> Wedding /
                        Venue Location *
                      </label>
                      <input
                        id="event-location"
                        name="eventLocation"
                        type="text"
                        value={form.eventLocation}
                        onChange={handleChange}
                        placeholder="e.g. City Palace, Udaipur"
                        required
                        className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                      />
                      {errors.eventLocation && (
                        <p className="text-xs text-error">{errors.eventLocation}</p>
                      )}
                    </div>
                  </div>

                  {/* Step 06: Date / Range */}
                  <div className="space-y-2">
                    <span className="font-label-caps text-label-caps uppercase text-on-surface block">
                      <span className="text-secondary mr-2 tabular-nums">06.</span> Wedding Date /
                      Range *
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label
                          htmlFor="event-date-start"
                          className="font-label-caps text-label-caps uppercase text-on-surface-variant block"
                        >
                          From Date *
                        </label>
                        <input
                          id="event-date-start"
                          name="startDate"
                          type="date"
                          min={todayISO}
                          value={form.startDate}
                          onChange={handleChange}
                          required
                          className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                        />
                        {errors.startDate && (
                          <p className="text-xs text-error">{errors.startDate}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor="event-date-end"
                          className="font-label-caps text-label-caps uppercase text-on-surface-variant block"
                        >
                          To Date (Optional)
                        </label>
                        <input
                          id="event-date-end"
                          name="endDate"
                          type="date"
                          min={form.startDate || todayISO}
                          value={form.endDate}
                          onChange={handleChange}
                          className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors"
                        />
                        {errors.endDate && <p className="text-xs text-error">{errors.endDate}</p>}
                      </div>
                    </div>
                  </div>

                  {/* Step 07: Additional Requirements / Note */}
                  <div className="space-y-2">
                    <label
                      htmlFor="event-notes"
                      className="font-label-caps text-label-caps uppercase text-on-surface block"
                    >
                      <span className="text-secondary mr-2 tabular-nums">07.</span> Additional
                      Requirements / Note
                    </label>
                    <textarea
                      id="event-notes"
                      name="notes"
                      rows={4}
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Share venue, ceremony schedule, or custom coverage requirements..."
                      className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-lg px-4 py-3.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-8 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary transition-colors duration-300 flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
                  >
                    <span>{submitting ? 'Submitting Reservation...' : 'Submit'}</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </form>
              ) : (
                <div
                  id="booking-success"
                  className="p-8 bg-secondary-container text-on-secondary-container rounded-xl text-center space-y-4"
                >
                  <span className="material-symbols-outlined text-4xl text-secondary">
                    task_alt
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-secondary-container">
                    Date Request Received
                  </h3>
                  <p className="font-label-caps text-xs uppercase tracking-widest text-secondary font-semibold">
                    Booking Reference: {confirmation.referenceCode}
                  </p>
                  <p
                    id="booking-summary"
                    className="font-body-md text-body-md text-on-secondary-container/90 max-w-md mx-auto"
                  >
                    Thank you, {confirmation.clientName}
                    {confirmation.partnerName ? ` & ${confirmation.partnerName}` : ''}. Our senior
                    producer is reviewing your {confirmation.purpose} dates ({confirmation.startDate}
                    {confirmation.endDate ? ` to ${confirmation.endDate}` : ''}) at{' '}
                    {confirmation.eventLocation} ({confirmation.selectedPackage}) and will reach out
                    via WhatsApp and email within 2 hours.
                  </p>
                  {confirmation.sheetSync?.configured && !confirmation.sheetSync?.synced && (
                    <p
                      role="status"
                      className="text-xs text-on-error-container bg-error-container/80 rounded-lg px-4 py-2 max-w-md mx-auto"
                    >
                      Your request was saved locally, but automatic studio sheet sync is temporarily
                      unavailable. Please also tap WhatsApp or Call Now to confirm immediately.
                    </p>
                  )}
                  <button
                    id="reset-booking-btn"
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary transition-colors"
                  >
                    Book Another Date
                  </button>
                </div>
              )}
            </div>

            {/* Right 5 Columns: Direct Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-surface-container-low rounded-2xl p-8 md:p-10 shadow-sm border border-outline-variant/20 space-y-6">
                <div className="space-y-2">
                  <span className="font-label-caps text-label-caps uppercase text-secondary">
                    Direct Contact
                  </span>
                  <h3 className="font-headline-md text-headline-md text-primary">
                    Connect With Us
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Prefer an immediate conversation about date availability? Reach our studio
                    directly by phone, WhatsApp, or social channels.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-surface rounded-xl p-5 shadow-sm border border-outline-variant/20 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-on-primary text-[20px]">
                          call
                        </span>
                      </div>
                      <div>
                        <span className="font-label-caps text-label-caps uppercase text-secondary block">
                          Contact No.
                        </span>
                        <a
                          href={CONTACT_INFO.phoneHref}
                          className="font-headline-sm text-headline-sm text-primary hover:text-secondary transition-colors tabular-nums"
                        >
                          {CONTACT_INFO.phoneDisplay}
                        </a>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-wider hover:bg-secondary transition-colors rounded-lg"
                      >
                        <span className="material-symbols-outlined text-[16px]">
                          phone_in_talk
                        </span>
                        <span>Call Now</span>
                      </a>
                      <a
                        href={CONTACT_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-surface-container text-on-surface font-label-caps text-label-caps uppercase tracking-wider hover:bg-secondary hover:text-on-secondary transition-colors rounded-lg"
                      >
                        <span className="material-symbols-outlined text-[16px]">chat</span>
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={CONTACT_INFO.emailHref}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-surface-container text-on-surface font-label-caps text-label-caps uppercase tracking-wider hover:bg-secondary hover:text-on-secondary transition-colors rounded-lg"
                      >
                        <span className="material-symbols-outlined text-[16px]">mail</span>
                        <span>Email</span>
                      </a>
                    </div>
                  </div>

                  {CONTACT_INFO.instagramAccounts.map((insta) => (
                    <a
                      key={insta.id}
                      href={insta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 bg-surface rounded-xl p-5 shadow-sm border border-outline-variant/20 hover:border-secondary transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-secondary text-[20px]">
                            photo_camera
                          </span>
                        </div>
                        <div>
                          <span className="font-label-caps text-label-caps uppercase text-secondary block">
                            Instagram · {insta.label}
                          </span>
                          <span className="font-body-md text-body-md text-primary font-medium group-hover:text-secondary transition-colors">
                            {insta.handle}
                          </span>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors text-[20px]">
                        arrow_outward
                      </span>
                    </a>
                  ))}

                  <a
                    href={CONTACT_INFO.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 bg-surface rounded-xl p-5 shadow-sm border border-outline-variant/20 hover:border-secondary transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-secondary text-[20px]">
                          public
                        </span>
                      </div>
                      <div>
                        <span className="font-label-caps text-label-caps uppercase text-secondary block">
                          Facebook
                        </span>
                        <span className="font-body-md text-body-md text-primary font-medium group-hover:text-secondary transition-colors">
                          SHOTHOUSE
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors text-[20px]">
                      arrow_outward
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
