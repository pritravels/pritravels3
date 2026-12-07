import React, { useEffect, useState } from 'react';
import {
  CurrencyCode,
  CUSTOM_VIBES,
  Destination,
  EXPERIENCES,
  ExperienceItem,
  formatPrice,
  TOUR_PACKAGES,
  TourPackage,
  TravelGuideArticle,
} from '../data/travelData';
import { ResilientImage } from './ResilientImage';

export interface SavedInquiry {
  id: string;
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  travelWindow: string;
  guests: number;
  days: number;
  vibeLabel: string;
  tourTitle?: string;
  tier?: string;
  estimatedTotalFormatted: string;
  createdAt: string;
  notes: string;
}

interface ModalBackdropProps {
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  ariaLabel: string;
}

const ModalBackdrop: React.FC<ModalBackdropProps> = ({
  onClose,
  children,
  maxWidthClass = 'max-w-4xl',
  ariaLabel,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-primary/60 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidthClass} bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

/* ============================================================================
   1. TOUR FULL ITINERARY & BOOKING MODAL
   ============================================================================ */
interface TourDetailModalProps {
  tour: TourPackage;
  currency: CurrencyCode;
  isSaved: boolean;
  onToggleSave: () => void;
  onSubmitInquiry: (inquiry: SavedInquiry) => void;
  onClose: () => void;
}

export const TourDetailModal: React.FC<TourDetailModalProps> = ({
  tour,
  currency,
  isSaved,
  onToggleSave,
  onSubmitInquiry,
  onClose,
}) => {
  const [tier, setTier] = useState<'boutique' | 'luxury'>('boutique');
  const [guestCount, setGuestCount] = useState(2);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'inclusions' | 'book'>('itinerary');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState('August 2026');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const perPersonUSD =
    tier === 'boutique' ? tour.priceUSD : tour.priceUSD + tour.luxurySupplementUSD;
  const totalUSD = perPersonUSD * guestCount;

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');

    const reference = `PRI-${Math.floor(1000 + Math.random() * 9000)}`;
    const inquiry: SavedInquiry = {
      id: `${Date.now()}`,
      reference,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || 'Not provided',
      travelWindow: travelDate.trim() || 'Flexible 2026',
      guests: guestCount,
      days: tour.days,
      vibeLabel: tour.categories.join(' · '),
      tourTitle: tour.title,
      tier: tier === 'boutique' ? '5-Star & Boutique Heritage' : 'Ultra-Luxury Private Villas',
      estimatedTotalFormatted: formatPrice(totalUSD, currency),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      notes: notes.trim(),
    };
    onSubmitInquiry(inquiry);
    setSubmittedRef(reference);
  };

  return (
    <ModalBackdrop onClose={onClose} ariaLabel={`${tour.title} itinerary details`}>
      {/* Top Banner */}
      <div className="relative h-56 md:h-64 shrink-0">
        <ResilientImage
          src={tour.image}
          alt={tour.title}
          fallbackTitle={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSave}
            className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
            aria-label={isSaved ? 'Remove from saved' : 'Save itinerary'}
          >
            <span
              className={`material-symbols-outlined text-[20px] ${
                isSaved ? 'material-symbols-filled text-tertiary-container' : ''
              }`}
            >
              {isSaved ? 'favorite' : 'favorite_border'}
            </span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary flex items-center justify-center hover:bg-surface-container-lowest transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="absolute bottom-5 left-6 right-6 text-surface-bright">
          <div className="flex flex-wrap items-center gap-2 text-xs text-primary-fixed-dim mb-1.5">
            <span className="font-bold uppercase tracking-wider">{tour.badge}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{tour.durationLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">★ {tour.rating.toFixed(2)} ({tour.reviews} reviews)</span>
          </div>
          <h2 className="font-headline-md md:font-headline-lg text-surface-bright leading-tight">
            {tour.title}
          </h2>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="overflow-y-auto p-6 md:p-8 space-y-6 flex-1">
        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          {tour.overview}
        </p>

        {/* Pricing & Tier Bar */}
        <div className="bg-surface-container-low rounded-2xl p-4 md:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <span className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-1.5">
              Accommodation Tier
            </span>
            <div className="inline-flex p-1 rounded-xl bg-surface-container">
              <button
                type="button"
                onClick={() => setTier('boutique')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  tier === 'boutique'
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Boutique Heritage
              </button>
              <button
                type="button"
                onClick={() => setTier('luxury')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  tier === 'luxury'
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Ultra-Luxury Villas
              </button>
            </div>
          </div>

          <div>
            <span className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-1.5">
              Travelers
            </span>
            <div className="inline-flex items-center gap-3 bg-surface-container-lowest rounded-xl px-3 py-1.5">
              <button
                type="button"
                onClick={() => setGuestCount((g) => Math.max(1, g - 1))}
                aria-label="Decrease travelers"
                className="w-7 h-7 rounded-full bg-surface-container text-primary flex items-center justify-center hover:bg-secondary-container cursor-pointer"
              >
                −
              </button>
              <span className="font-label-lg text-label-lg font-bold text-primary tabular-nums min-w-[60px] text-center">
                {guestCount} {guestCount === 1 ? 'Guest' : 'Guests'}
              </span>
              <button
                type="button"
                onClick={() => setGuestCount((g) => Math.min(12, g + 1))}
                aria-label="Increase travelers"
                className="w-7 h-7 rounded-full bg-surface-container text-primary flex items-center justify-center hover:bg-secondary-container cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <div className="md:text-right">
            <span className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Estimated Private Total
            </span>
            <span className="font-headline-md text-headline-md text-primary font-semibold tabular-nums">
              {formatPrice(totalUSD, currency)}
            </span>
            <span className="block text-xs text-on-surface-variant tabular-nums">
              {formatPrice(perPersonUSD, currency)} per person
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-surface-container pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('itinerary')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'itinerary'
                ? 'bg-secondary-container text-on-secondary-container'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            Day-by-Day Itinerary ({tour.days} Days)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('inclusions')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'inclusions'
                ? 'bg-secondary-container text-on-secondary-container'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            What’s Included
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('book')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'book'
                ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                : 'bg-surface-container-low text-primary hover:bg-tertiary-fixed/60'
            }`}
          >
            Reserve / Request Dates
          </button>
        </div>

        {/* Tab 1: Itinerary */}
        {activeTab === 'itinerary' && (
          <div className="space-y-4">
            {tour.itinerary.map((dayItem) => (
              <div
                key={dayItem.day}
                className="flex gap-4 p-4 rounded-2xl bg-surface-container-low/70"
              >
                <div className="w-12 h-12 rounded-xl bg-primary text-surface-bright flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] uppercase tracking-wider opacity-80">Day</span>
                  <span className="font-headline-sm text-lg font-bold leading-none tabular-nums">
                    {dayItem.day}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="font-headline-sm text-headline-sm text-primary text-lg">
                      {dayItem.title}
                    </h3>
                    <span className="text-xs font-semibold text-secondary">
                      {dayItem.location}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-2">
                    {dayItem.description}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs text-primary font-medium">
                    <span className="material-symbols-outlined text-[15px] text-secondary">
                      hotel
                    </span>
                    <span>Stay: {dayItem.stay}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Inclusions */}
        {activeTab === 'inclusions' && (
          <div className="space-y-3 bg-surface-container-low rounded-2xl p-6">
            <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
              Included in Your Private Expedition
            </h3>
            {tour.inclusions.map((inc) => (
              <div key={inc} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">
                  check_circle
                </span>
                <span className="font-body-md text-body-md text-on-surface">{inc}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Reserve / Request */}
        {activeTab === 'book' && (
          <div>
            {submittedRef ? (
              <div className="bg-secondary-container/40 rounded-2xl p-6 text-center space-y-3">
                <span className="material-symbols-outlined text-4xl text-secondary">
                  verified
                </span>
                <h3 className="font-headline-md text-headline-md text-primary">
                  Request Received · {submittedRef}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
                  Thank you, {fullName}. Our Colombo travel architects are checking villa availability for{' '}
                  <strong>{tour.title}</strong> ({guestCount} guests, {travelDate}) and will email a tailored proposal within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 px-6 py-2.5 rounded-full bg-primary text-surface-bright font-label-md font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookSubmit} className="space-y-4">
                {formError && (
                  <div className="px-4 py-2.5 rounded-xl bg-error-container text-on-error-container text-sm font-medium">
                    {formError}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Elena Rostova"
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 focus:outline-none focus:border-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 focus:outline-none focus:border-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                      WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+41 79 123 45 67"
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 focus:outline-none focus:border-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                      Preferred Travel Window
                    </label>
                    <input
                      type="text"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      placeholder="August 2026"
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 focus:outline-none focus:border-secondary text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                    Customizations or Special Requests
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add an extra beach night in Tangalle, vegetarian dining preferences, or honeymoon perks..."
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 focus:outline-none focus:border-secondary text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg font-bold shadow-md transition-colors cursor-pointer"
                >
                  Request Availability &amp; Custom Proposal
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Sticky Bottom Action Bar when viewing itinerary/inclusions */}
      {activeTab !== 'book' && (
        <div className="border-t border-surface-container bg-surface-container-lowest px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="text-sm text-on-surface-variant">
            Flexible 100% tailor-made route ·{' '}
            <strong className="text-primary tabular-nums">
              {formatPrice(totalUSD, currency)}
            </strong>{' '}
            for {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('book')}
            className="px-6 py-2.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg font-bold shadow-sm transition-colors cursor-pointer"
          >
            Reserve This Itinerary
          </button>
        </div>
      )}
    </ModalBackdrop>
  );
};

/* ============================================================================
   2. DESTINATION DETAIL MODAL
   ============================================================================ */
interface DestinationModalProps {
  destination: Destination;
  currency: CurrencyCode;
  onSelectTour: (tour: TourPackage) => void;
  onPlanDestinationTrip: (destName: string) => void;
  onClose: () => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  currency,
  onSelectTour,
  onPlanDestinationTrip,
  onClose,
}) => {
  const matchingTours = TOUR_PACKAGES.filter((t) =>
    destination.matchingTourIds.includes(t.id)
  );

  return (
    <ModalBackdrop onClose={onClose} maxWidthClass="max-w-3xl" ariaLabel={destination.displayTitle}>
      <div className="relative h-56 shrink-0">
        <ResilientImage
          src={destination.image}
          alt={destination.displayTitle}
          fallbackTitle={destination.displayTitle}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
        <div className="absolute bottom-5 left-6 right-6 text-surface-bright">
          <div className="flex items-center gap-2 text-xs text-primary-fixed-dim mb-1">
            <span className="uppercase tracking-wider font-bold">{destination.badge}</span>
            <span aria-hidden="true">·</span>
            <span>{destination.meta}</span>
          </div>
          <h2 className="font-headline-lg text-surface-bright leading-tight">
            {destination.displayTitle}
          </h2>
        </div>
      </div>

      <div className="overflow-y-auto p-6 md:p-8 space-y-6">
        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          {destination.summary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low rounded-2xl p-4">
          <div>
            <span className="block font-label-sm uppercase tracking-wider text-secondary font-bold">
              Best Time to Visit
            </span>
            <span className="text-sm font-medium text-primary">{destination.bestSeason}</span>
          </div>
          <div>
            <span className="block font-label-sm uppercase tracking-wider text-secondary font-bold">
              Travel Time from Colombo
            </span>
            <span className="text-sm font-medium text-primary">
              {destination.driveTimeFromColombo}
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
            Signature Experiences in {destination.name}
          </h3>
          <ul className="space-y-2">
            {destination.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-on-surface">
                <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                  check_circle
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
            Vetted Luxury Stays
          </h3>
          <p className="text-sm text-on-surface-variant">
            {destination.curatedStays.join(' · ')}
          </p>
        </div>

        {matchingTours.length > 0 && (
          <div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
              Itineraries Featuring {destination.name}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matchingTours.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectTour(t);
                  }}
                  className="p-4 rounded-2xl bg-surface-container-low hover:bg-secondary-container/40 text-left transition-colors cursor-pointer flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="block font-headline-sm text-base text-primary">
                      {t.title}
                    </span>
                    <span className="text-xs text-on-surface-variant tabular-nums">
                      {t.durationLabel} · From {formatPrice(t.priceUSD, currency)}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-secondary text-[18px]">
                    arrow_forward
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={() => {
              onClose();
              onPlanDestinationTrip(destination.name);
            }}
            className="px-6 py-3 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold transition-colors cursor-pointer"
          >
            Include {destination.name} in Custom Trip
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ============================================================================
   3. EXPERIENCE DETAIL MODAL
   ============================================================================ */
interface ExperienceModalProps {
  experience: ExperienceItem;
  isAdded: boolean;
  onToggleAdd: () => void;
  onClose: () => void;
}

export const ExperienceModal: React.FC<ExperienceModalProps> = ({
  experience,
  isAdded,
  onToggleAdd,
  onClose,
}) => {
  return (
    <ModalBackdrop onClose={onClose} maxWidthClass="max-w-xl" ariaLabel={experience.title}>
      <div className="p-6 md:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl ${experience.iconBgClass}`}
            >
              {experience.emoji}
            </div>
            <div>
              <span className="font-label-sm uppercase tracking-wider text-secondary font-bold">
                {experience.locations}
              </span>
              <h2 className="font-headline-md text-headline-md text-primary">
                {experience.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-surface-container text-primary flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <p className="font-body-md text-body-md text-on-surface leading-relaxed">
          {experience.description}
        </p>

        <div className="grid grid-cols-2 gap-4 bg-surface-container-low rounded-2xl p-4 text-sm">
          <div>
            <span className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold">
              Typical Duration
            </span>
            <span className="text-primary font-semibold">{experience.duration}</span>
          </div>
          <div>
            <span className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold">
              Ideal Season
            </span>
            <span className="text-primary font-semibold">{experience.bestMonths}</span>
          </div>
        </div>

        <div className="bg-primary/5 rounded-2xl p-4">
          <span className="block font-label-sm uppercase tracking-wider text-secondary font-bold mb-1">
            PRI Concierge Note
          </span>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {experience.insiderNote}
          </p>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-surface-container text-on-surface font-label-md font-semibold cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onToggleAdd();
              onClose();
            }}
            className={`px-6 py-2.5 rounded-full font-label-lg font-bold transition-colors cursor-pointer ${
              isAdded
                ? 'bg-surface-container-high text-primary hover:bg-error-container hover:text-on-error-container'
                : 'bg-tertiary-fixed text-on-tertiary-fixed hover:bg-tertiary-fixed-dim'
            }`}
          >
            {isAdded ? 'Remove from Custom Trip' : 'Add to My Custom Trip'}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ============================================================================
   4. TRAVEL GUIDE ARTICLE MODAL
   ============================================================================ */
interface ArticleModalProps {
  article: TravelGuideArticle;
  onPlanTripFromGuide: (guideTitle: string) => void;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onPlanTripFromGuide,
  onClose,
}) => {
  return (
    <ModalBackdrop onClose={onClose} maxWidthClass="max-w-3xl" ariaLabel={article.title}>
      <div className="relative h-56 shrink-0">
        <ResilientImage
          src={article.image}
          alt={article.title}
          fallbackTitle={article.category}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close article"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-primary flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>
        <div className="absolute bottom-5 left-6 right-6 text-surface-bright">
          <div className="flex items-center gap-2 text-xs text-primary-fixed-dim mb-1.5">
            <span className="uppercase tracking-wider font-bold">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h2 className="font-headline-md md:font-headline-lg text-surface-bright leading-tight">
            {article.title}
          </h2>
        </div>
      </div>

      <div className="overflow-y-auto p-6 md:p-8 space-y-6">
        <div className="text-sm text-on-surface-variant border-b border-surface-container pb-4">
          Written by <strong className="text-primary">{article.author}</strong> ·{' '}
          {article.authorRole}
        </div>

        <p className="font-body-lg text-body-lg text-on-surface leading-relaxed">
          {article.excerpt}
        </p>

        <div className="space-y-5">
          {article.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                {sec.heading}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-low rounded-2xl p-5">
          <h4 className="font-label-sm uppercase tracking-wider text-secondary font-bold mb-3">
            Field Notes from Our Chauffeur-Guides
          </h4>
          <ul className="space-y-2">
            {article.quickTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-sm text-on-surface">
                <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                  tips_and_updates
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-surface-container text-on-surface font-label-md font-semibold cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onPlanTripFromGuide(article.title);
            }}
            className="px-6 py-2.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold cursor-pointer"
          >
            Plan a Trip Around This Guide
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ============================================================================
   5. BESPOKE TRIP PLANNER MODAL
   ============================================================================ */
interface TripPlannerModalProps {
  initialDays: number;
  initialVibeId: string;
  selectedExperienceIds: string[];
  initialNote?: string;
  currency: CurrencyCode;
  onSubmitInquiry: (inquiry: SavedInquiry) => void;
  onClose: () => void;
}

export const TripPlannerModal: React.FC<TripPlannerModalProps> = ({
  initialDays,
  initialVibeId,
  selectedExperienceIds,
  initialNote = '',
  currency,
  onSubmitInquiry,
  onClose,
}) => {
  const [days, setDays] = useState(initialDays);
  const [vibeId, setVibeId] = useState(initialVibeId);
  const [guests, setGuests] = useState(2);
  const [travelWindow, setTravelWindow] = useState('Flexible (2026)');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState(initialNote);
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const activeVibe = CUSTOM_VIBES.find((v) => v.id === vibeId) || CUSTOM_VIBES[0];
  const estimatedTotalUSD = days * activeVibe.dailyEstimateUSD * guests;
  const addedExperienceNames = EXPERIENCES.filter((e) =>
    selectedExperienceIds.includes(e.id)
  ).map((e) => e.title);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your name so our Colombo architect knows who to address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const reference = `PRI-${Math.floor(1000 + Math.random() * 9000)}`;
    const combinedNotes = [
      addedExperienceNames.length > 0
        ? `Experiences: ${addedExperienceNames.join(', ')}`
        : '',
      notes.trim(),
    ]
      .filter(Boolean)
      .join(' | ');

    onSubmitInquiry({
      id: `${Date.now()}`,
      reference,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || 'Not provided',
      travelWindow: travelWindow.trim() || 'Flexible 2026',
      guests,
      days,
      vibeLabel: activeVibe.label,
      estimatedTotalFormatted: formatPrice(estimatedTotalUSD, currency),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      notes: combinedNotes,
    });
    setConfirmedRef(reference);
  };

  return (
    <ModalBackdrop onClose={onClose} maxWidthClass="max-w-2xl" ariaLabel="Plan Your Bespoke Trip">
      <div className="bg-primary text-surface-bright px-6 py-5 flex items-center justify-between shrink-0">
        <div>
          <span className="font-label-sm uppercase tracking-widest text-primary-fixed-dim">
            Bespoke Ceylon Architect
          </span>
          <h2 className="font-headline-md text-surface-bright">Design Your Custom Trip</h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close planner"
          className="w-9 h-9 rounded-full bg-primary-container text-surface-bright flex items-center justify-center hover:bg-secondary cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>

      <div className="overflow-y-auto p-6 md:p-8 space-y-5">
        {confirmedRef ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl">check_circle</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary">
              Proposal Request Confirmed · {confirmedRef}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
              Our lead Ceylon journey designer has received your {days}-day {activeVibe.label} request for {guests}{' '}
              {guests === 1 ? 'traveler' : 'travelers'}. Expect a custom day-by-day villa &amp; chauffeur dossier in your inbox within 24 hours.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-8 py-3 rounded-full bg-primary text-surface-bright font-label-lg font-bold cursor-pointer"
            >
              Return to PRI Travels
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="px-4 py-2.5 rounded-xl bg-error-container text-on-error-container text-sm font-medium">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low rounded-2xl p-4">
              <div>
                <label className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1">
                  Duration ({days} Days)
                </label>
                <input
                  type="range"
                  min={4}
                  max={21}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-secondary cursor-pointer"
                />
              </div>
              <div>
                <label className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-1">
                  Guests &amp; Estimate
                </label>
                <div className="flex items-center justify-between">
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="bg-surface-container-lowest rounded-lg px-3 py-1.5 text-sm font-semibold text-primary border border-outline-variant/50"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Traveler' : 'Travelers'}
                      </option>
                    ))}
                  </select>
                  <span className="font-headline-sm text-lg text-primary font-bold tabular-nums">
                    {formatPrice(estimatedTotalUSD, currency)}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-2">
                Journey Rhythm
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CUSTOM_VIBES.map((vibe) => (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => setVibeId(vibe.id)}
                    className={`px-3 py-2 rounded-xl text-left text-xs font-semibold cursor-pointer transition-colors ${
                      vibe.id === vibeId
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {vibe.label}
                  </button>
                ))}
              </div>
            </div>

            {addedExperienceNames.length > 0 && (
              <div className="text-xs text-secondary bg-secondary-container/30 rounded-xl px-4 py-2.5">
                <strong>Added Experiences:</strong> {addedExperienceNames.join(' · ')}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm focus:outline-none focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm focus:outline-none focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                  WhatsApp / Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+44 7700 900077"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm focus:outline-none focus:border-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                  Target Travel Dates
                </label>
                <input
                  type="text"
                  value={travelWindow}
                  onChange={(e) => setTravelWindow(e.target.value)}
                  placeholder="December 2026"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm focus:outline-none focus:border-secondary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">
                Dream Stays, Dietary or Pace Notes
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about preferred tea bungalows, wildlife priorities, or special celebrations..."
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/50 text-sm focus:outline-none focus:border-secondary"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-tertiary-fixed hover:bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg font-bold shadow-md transition-colors cursor-pointer"
            >
              Send Bespoke Trip Request
            </button>
          </form>
        )}
      </div>
    </ModalBackdrop>
  );
};

/* ============================================================================
   6. SAVED JOURNEYS & INQUIRIES DRAWER
   ============================================================================ */
interface SavedJourneysDrawerProps {
  savedTourIds: string[];
  inquiries: SavedInquiry[];
  currency: CurrencyCode;
  onSelectTour: (tour: TourPackage) => void;
  onRemoveSavedTour: (tourId: string) => void;
  onRemoveInquiry: (id: string) => void;
  onOpenPlanModal: () => void;
  onClose: () => void;
}

export const SavedJourneysDrawer: React.FC<SavedJourneysDrawerProps> = ({
  savedTourIds,
  inquiries,
  currency,
  onSelectTour,
  onRemoveSavedTour,
  onRemoveInquiry,
  onOpenPlanModal,
  onClose,
}) => {
  const savedTours = TOUR_PACKAGES.filter((t) => savedTourIds.includes(t.id));

  return (
    <ModalBackdrop
      onClose={onClose}
      maxWidthClass="max-w-xl"
      ariaLabel="Your Saved Journeys and Trip Requests"
    >
      <div className="bg-primary text-surface-bright px-6 py-5 flex items-center justify-between shrink-0">
        <div>
          <span className="font-label-sm uppercase tracking-widest text-primary-fixed-dim">
            Traveler Dossier
          </span>
          <h2 className="font-headline-md text-surface-bright">
            Saved Journeys &amp; Requests
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close drawer"
          className="w-9 h-9 rounded-full bg-primary-container text-surface-bright flex items-center justify-center hover:bg-secondary cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>

      <div className="overflow-y-auto p-6 space-y-6">
        {/* Saved Tours */}
        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
            Shortlisted Tours ({savedTours.length})
          </h3>
          {savedTours.length === 0 ? (
            <p className="text-sm text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
              Click the heart icon on any signature expedition card to save it here for quick comparison.
            </p>
          ) : (
            <div className="space-y-3">
              {savedTours.map((tour) => (
                <div
                  key={tour.id}
                  className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-surface-container-low"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectTour(tour);
                    }}
                    className="flex items-center gap-3 text-left flex-1 cursor-pointer"
                  >
                    <ResilientImage
                      src={tour.image}
                      alt={tour.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <span className="block font-headline-sm text-base text-primary">
                        {tour.title}
                      </span>
                      <span className="text-xs text-on-surface-variant tabular-nums">
                        {tour.durationLabel} · From {formatPrice(tour.priceUSD, currency)}
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveSavedTour(tour.id)}
                    aria-label={`Remove ${tour.title}`}
                    className="w-8 h-8 rounded-full hover:bg-surface-container text-on-surface-variant flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submitted Inquiries */}
        <div>
          <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
            Submitted Trip Inquiries ({inquiries.length})
          </h3>
          {inquiries.length === 0 ? (
            <div className="text-sm text-on-surface-variant bg-surface-container-low rounded-2xl p-4 flex flex-col gap-3">
              <p>You haven’t submitted a custom proposal request yet.</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPlanModal();
                }}
                className="self-start px-5 py-2 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-bold text-xs cursor-pointer"
              >
                Start Custom Trip Request
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-2xl bg-surface-container-low space-y-1.5 relative"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label-sm uppercase tracking-wider text-secondary font-bold tabular-nums">
                      Ref: {inq.reference} · {inq.createdAt}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveInquiry(inq.id)}
                      aria-label="Delete inquiry"
                      className="text-on-surface-variant hover:text-error cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[17px]">close</span>
                    </button>
                  </div>
                  <p className="font-headline-sm text-base text-primary">
                    {inq.tourTitle ? inq.tourTitle : `${inq.days}-Day Custom Sri Lanka Journey`}
                  </p>
                  <p className="text-xs text-on-surface-variant tabular-nums">
                    {inq.guests} Guests · {inq.travelWindow} · Est. {inq.estimatedTotalFormatted}
                  </p>
                  {inq.notes && (
                    <p className="text-xs text-on-surface-variant italic pt-1">{inq.notes}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
};
