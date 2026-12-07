import React from 'react';
import {
  CurrencyCode,
  CUSTOM_VIBES,
  EXPERIENCES,
  formatPrice,
} from '../data/travelData';

interface CustomTripSectionProps {
  days: number;
  onDaysChange: (days: number) => void;
  selectedVibeId: string;
  onSelectVibe: (vibeId: string) => void;
  selectedExperienceIds: string[];
  onRemoveExperience: (id: string) => void;
  currency: CurrencyCode;
  onBuildMyTrip: () => void;
}

export const CustomTripSection: React.FC<CustomTripSectionProps> = ({
  days,
  onDaysChange,
  selectedVibeId,
  onSelectVibe,
  selectedExperienceIds,
  onRemoveExperience,
  currency,
  onBuildMyTrip,
}) => {
  const activeVibe =
    CUSTOM_VIBES.find((v) => v.id === selectedVibeId) || CUSTOM_VIBES[0];
  const estimatedTotalUSD = days * activeVibe.dailyEstimateUSD;
  const addedExperiences = EXPERIENCES.filter((e) =>
    selectedExperienceIds.includes(e.id)
  );

  return (
    <section
      id="custom-trip"
      className="w-full py-space-xl bg-surface-container-lowest relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="bg-primary text-surface-bright rounded-3xl p-8 md:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Ambient radial glow behind content */}
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-secondary/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-tertiary-container/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-primary-fixed-dim font-label-sm text-label-sm uppercase tracking-wider self-start">
                <span>Bespoke Trip Designer</span>
              </div>
              <h2 className="font-display-hero text-headline-lg md:text-display-hero font-normal tracking-tight text-surface-bright [text-wrap:balance]">
                Your Journey.{' '}
                <span className="italic text-tertiary-fixed-dim">Your Way.</span>
              </h2>
              <p className="font-body-lg text-body-lg text-surface-container-high leading-relaxed max-w-xl">
                Prefer slow mornings over early safari game drives? Want a private chef in your hillside tea bungalow? Tell us your dream cadence and our travel architects will design your custom Ceylon escape within 24 hours.
              </p>

              {/* Added Experiences Summary */}
              {addedExperiences.length > 0 && (
                <div className="bg-primary-container/70 rounded-2xl p-4 max-w-xl">
                  <p className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim mb-2">
                    Included Experiences ({addedExperiences.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {addedExperiences.map((exp) => (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => onRemoveExperience(exp.id)}
                        title="Click to remove"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-surface-bright text-xs font-medium hover:bg-tertiary-container transition-colors cursor-pointer"
                      >
                        <span>{exp.emoji}</span>
                        <span>{exp.title}</span>
                        <span className="material-symbols-outlined text-[14px]">close</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-secondary text-surface-bright font-label-lg text-label-lg font-bold hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-all shadow-lg"
                  href="https://wa.me/94743802818"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  <span>Chat with Ceylon Specialist</span>
                </a>
                <span className="text-surface-container-high font-body-sm text-body-sm">
                  Colombo &amp; Galle desk · Specialists available daily
                </span>
              </div>
            </div>

            {/* Right Interactive Micro-Configurator Card */}
            <div className="lg:col-span-5 bg-surface-container-lowest text-on-surface rounded-2xl p-6 md:p-8 shadow-xl">
              <h3 className="font-headline-sm text-headline-sm text-primary mb-1">
                Tailor Your Route
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">
                Quick estimate of your ideal island journey
              </p>

              <div className="space-y-5">
                {/* Duration Selector */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="days-slider"
                      className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold"
                    >
                      Duration:{' '}
                      <span className="text-primary font-bold tabular-nums">
                        {days} Days
                      </span>
                    </label>
                    <span className="text-xs font-semibold text-secondary tabular-nums">
                      Est. {formatPrice(estimatedTotalUSD, currency)} / person
                    </span>
                  </div>
                  <input
                    id="days-slider"
                    type="range"
                    min={4}
                    max={21}
                    value={days}
                    onChange={(e) => onDaysChange(Number(e.target.value))}
                    className="w-full accent-secondary cursor-pointer bg-surface-container-high h-2 rounded-full"
                  />
                  <div className="flex justify-between text-[11px] text-on-surface-variant mt-1 font-semibold tabular-nums">
                    <span>4 Days</span>
                    <span>10 Days</span>
                    <span>21 Days</span>
                  </div>
                </div>

                {/* Rhythm Options */}
                <div>
                  <span className="block font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold mb-2">
                    Preferred Rhythm
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {CUSTOM_VIBES.map((vibe) => {
                      const active = vibe.id === selectedVibeId;
                      return (
                        <button
                          key={vibe.id}
                          type="button"
                          onClick={() => onSelectVibe(vibe.id)}
                          className={`px-3 py-2.5 rounded-xl text-left font-label-md text-label-md font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-secondary-container text-on-secondary-container ring-1 ring-secondary/30'
                              : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                          }`}
                        >
                          {vibe.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Suggested Route Preview */}
                <div className="rounded-xl bg-surface-container-low px-3.5 py-3">
                  <span className="block font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold mb-1">
                    Suggested Circuit
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface font-medium">
                    {activeVibe.routeHint}
                  </p>
                </div>

                {/* Action */}
                <button
                  type="button"
                  onClick={onBuildMyTrip}
                  className="w-full py-3.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 hover:bg-tertiary-fixed-dim transition-all shadow-md mt-2 cursor-pointer"
                >
                  <span>Build My Trip</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
