import React from 'react';
import { DESTINATIONS, Destination } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface DestinationsSectionProps {
  onSelectDestination: (destination: Destination) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  onSelectDestination,
}) => {
  const ella = DESTINATIONS[0];
  const secondary = DESTINATIONS.slice(1, 3);
  const compact = DESTINATIONS.slice(3);

  return (
    <section id="destinations" className="w-full py-space-xl bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              <span>Wander the Pearl of the Indian Ocean</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Iconic Destinations Across the Island
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            From the cloud forests of the central peaks to sun-baked Dutch colonial ramparts, each region holds its own ancient heartbeat.
          </p>
        </div>

        {/* Asymmetrical Magazine Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Ella (Featured Large Card) */}
          <button
            type="button"
            onClick={() => onSelectDestination(ella)}
            className="md:col-span-2 lg:col-span-2 group relative rounded-2xl overflow-hidden min-h-[380px] shadow-sm flex flex-col justify-end p-8 text-surface-bright text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed"
          >
            <ResilientImage
              src={ella.image}
              alt={ella.displayTitle}
              fallbackTitle={ella.displayTitle}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2 text-xs text-surface-bright/90">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed font-bold">
                  {ella.badge}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-tertiary-fixed-dim text-xs font-medium">{ella.meta}</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-2">{ella.displayTitle}</h3>
              <p className="font-body-md text-body-md text-surface-container-high line-clamp-2 mb-4">
                {ella.summary}
              </p>
              <span className="inline-flex items-center gap-1 font-label-md text-label-md text-primary-fixed group-hover:text-surface-bright transition-colors font-bold">
                <span>Explore Ella Routes</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </span>
            </div>
          </button>

          {/* Sigiriya & Galle Fort */}
          {secondary.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => onSelectDestination(dest)}
              className="group relative rounded-2xl overflow-hidden min-h-[380px] shadow-sm flex flex-col justify-end p-6 text-surface-bright text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed"
            >
              <ResilientImage
                alt={dest.displayTitle}
                src={dest.image}
                fallbackTitle={dest.displayTitle}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
              <div className="relative z-10">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim mb-1.5 inline-block">
                  {dest.badge}
                </span>
                <h3 className="font-headline-sm text-headline-sm mb-1">{dest.displayTitle}</h3>
                <p className="font-body-sm text-body-sm text-surface-container-high line-clamp-2 mb-3">
                  {dest.summary}
                </p>
                <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary-fixed group-hover:text-surface-bright transition-colors font-bold">
                  <span>View Itineraries →</span>
                </span>
              </div>
            </button>
          ))}

          {/* Kandy, Yala, Nuwara Eliya, Mirissa */}
          {compact.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => onSelectDestination(dest)}
              className="group relative rounded-2xl overflow-hidden min-h-[300px] shadow-sm flex flex-col justify-end p-6 text-surface-bright text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-fixed"
            >
              <ResilientImage
                alt={dest.displayTitle}
                src={dest.image}
                fallbackTitle={dest.displayTitle}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent" />
              <div className="relative z-10">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim mb-1.5 inline-block">
                  {dest.badge}
                </span>
                <h3 className="font-headline-sm text-headline-sm mb-1">{dest.displayTitle}</h3>
                <p className="font-body-sm text-body-sm text-surface-container-high line-clamp-2 mb-3">
                  {dest.summary}
                </p>
                <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-primary-fixed group-hover:text-surface-bright font-bold">
                  Explore →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
