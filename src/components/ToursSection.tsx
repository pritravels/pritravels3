import React from 'react';
import {
  CurrencyCode,
  formatPrice,
  TourCategory,
  TourPackage,
} from '../data/travelData';
import { SearchCriteria } from './HeroSection';
import { ResilientImage } from './ResilientImage';

interface ToursSectionProps {
  tours: TourPackage[];
  selectedCategory: TourCategory;
  onSelectCategory: (cat: TourCategory) => void;
  searchFilter: SearchCriteria | null;
  onClearSearchFilter: () => void;
  currency: CurrencyCode;
  savedTourIds: string[];
  onToggleSaveTour: (tourId: string) => void;
  onSelectTour: (tour: TourPackage) => void;
  onOpenPlanModal: () => void;
}

const CATEGORIES: TourCategory[] = [
  'All Expeditions',
  'Heritage & Culture',
  'Wildlife Safari',
  'Scenic Highlands',
];

const BADGE_CLASSES: Record<TourPackage['badgeVariant'], string> = {
  secondary: 'bg-secondary text-on-secondary',
  tertiary: 'bg-tertiary-container text-surface-bright',
  'primary-container': 'bg-primary-container text-primary-fixed-dim',
  'surface-highest': 'bg-surface-container-highest text-on-surface',
};

const REGION_LABELS: Record<SearchCriteria['region'], string> = {
  all: 'All Sri Lanka',
  highlands: 'Central Highlands & Ella',
  coast: 'Southern & Wild Coast',
  triangle: 'Cultural Triangle',
  wildlife: 'Safari & National Parks',
};

const EXPERIENCE_LABELS: Record<SearchCriteria['experience'], string> = {
  bespoke: 'Private Bespoke',
  safari: 'Wildlife & Safari',
  honeymoon: 'Honeymoon Romance',
  heritage: 'Heritage & Architecture',
};

export const ToursSection: React.FC<ToursSectionProps> = ({
  tours,
  selectedCategory,
  onSelectCategory,
  searchFilter,
  onClearSearchFilter,
  currency,
  savedTourIds,
  onToggleSaveTour,
  onSelectTour,
  onOpenPlanModal,
}) => {
  return (
    <section id="tours" className="w-full py-space-xl bg-surface">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header with Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              <span>Curated Signature Expeditions</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Handcrafted Island Itineraries
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-2"
            id="tour-filters"
            role="tablist"
            aria-label="Filter tour expeditions"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 rounded-full font-label-md text-label-md font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-secondary-container text-on-secondary-container shadow-xs'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Hero Search Summary Banner */}
        {searchFilter && (
          <div className="mb-8 px-5 py-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/40 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-sm text-on-surface">
              <span className="material-symbols-outlined text-secondary text-[18px]">
                filter_alt
              </span>
              <span className="font-semibold text-primary">
                Showing journeys matching:
              </span>
              <span className="text-on-surface-variant">
                {REGION_LABELS[searchFilter.region]} · {EXPERIENCE_LABELS[searchFilter.experience]} ·{' '}
                {searchFilter.guests} · {searchFilter.travelWindow}
              </span>
            </div>
            <button
              type="button"
              onClick={onClearSearchFilter}
              className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:text-primary cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
              <span>Reset Search</span>
            </button>
          </div>
        )}

        {/* Tour Cards Grid */}
        {tours.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-2xl p-10 text-center shadow-sm">
            <span className="material-symbols-outlined text-4xl text-secondary mb-3">
              travel_explore
            </span>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
              No pre-set itinerary matches every filter simultaneously
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mx-auto mb-6">
              Every PRI Travels journey is 100% customizable. Let our Colombo travel architects build this exact route around your dates, or reset filters to browse all signature circuits.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenPlanModal}
                className="px-6 py-3 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold hover:bg-tertiary-fixed-dim transition-colors cursor-pointer"
              >
                Request Custom Route
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('All Expeditions');
                  onClearSearchFilter();
                }}
                className="px-6 py-3 rounded-full bg-surface-container text-primary font-label-lg text-label-lg font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Show All Expeditions
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tours.map((tour) => {
              const isSaved = savedTourIds.includes(tour.id);
              return (
                <article
                  key={tour.id}
                  className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <ResilientImage
                      alt={tour.title}
                      src={tour.image}
                      fallbackTitle={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shadow-sm ${
                        BADGE_CLASSES[tour.badgeVariant]
                      }`}
                    >
                      {tour.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleSaveTour(tour.id)}
                      aria-label={isSaved ? `Remove ${tour.title} from saved` : `Save ${tour.title}`}
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          isSaved ? 'material-symbols-filled text-tertiary-container' : 'text-primary'
                        }`}
                      >
                        {isSaved ? 'favorite' : 'favorite_border'}
                      </span>
                    </button>

                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-label-sm font-bold flex items-center gap-1 tabular-nums">
                      <span className="material-symbols-outlined text-[15px]">schedule</span>
                      <span>{tour.durationLabel}</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-on-tertiary-container font-label-sm text-label-sm mb-2 tabular-nums">
                        <span className="material-symbols-outlined material-symbols-filled text-[16px] text-on-tertiary-container">
                          star
                        </span>
                        <span className="font-bold text-on-surface">{tour.rating.toFixed(2)}</span>
                        <span className="text-on-surface-variant">({tour.reviews} reviews)</span>
                      </div>

                      <h3 className="font-headline-sm text-headline-sm text-primary mb-2 group-hover:text-secondary transition-colors">
                        {tour.title}
                      </h3>

                      <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                        {tour.routeSummary}
                      </p>

                      <div className="space-y-1.5 py-3 bg-surface-container-low rounded-xl px-3 font-body-sm text-body-sm text-on-surface mb-4">
                        {tour.perks.map((perk) => (
                          <div key={perk} className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-[16px]">
                              check_circle
                            </span>
                            <span>{perk}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-label-sm font-label-sm uppercase tracking-wider text-on-surface-variant">
                            From
                          </span>
                          <span className="font-headline-md text-headline-md text-primary font-semibold block leading-tight tabular-nums">
                            {formatPrice(tour.priceUSD, currency)}
                          </span>
                        </div>
                        <span className="text-body-sm text-on-surface-variant font-medium">
                          / person
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectTour(tour)}
                        className="w-full py-3 rounded-full bg-primary hover:bg-primary-container text-surface-bright font-label-md text-label-md font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>View Full Itinerary</span>
                        <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
