import React from 'react';
import { EXPERIENCES, ExperienceItem } from '../data/travelData';

interface ExperiencesSectionProps {
  selectedExperienceIds: string[];
  onSelectExperience: (exp: ExperienceItem) => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  selectedExperienceIds,
  onSelectExperience,
}) => {
  return (
    <section
      id="experiences"
      className="w-full py-space-xl bg-surface-container relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
            <span>Pure Sri Lankan Moments</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
            Immersive Experiences Designed for All Senses
          </h2>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            Beyond traditional sightseeing: wake up to temple chants, track leopards at first light, and master Ceylon spice craftsmanship.
          </p>
        </div>

        {/* 8 Sensory Experience Cards (Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp) => {
            const isAdded = selectedExperienceIds.includes(exp.id);
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => onSelectExperience(exp)}
                className={`bg-surface-container-lowest p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isAdded ? 'ring-2 ring-secondary' : ''
                }`}
              >
                <div className="flex items-start justify-between w-full mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform ${exp.iconBgClass}`}
                  >
                    {exp.emoji}
                  </div>
                  {isAdded && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-secondary">
                      <span className="material-symbols-outlined text-[16px]">check_circle</span>
                      <span>In Trip</span>
                    </span>
                  )}
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-2 group-hover:text-secondary transition-colors">
                  {exp.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant flex-1">
                  {exp.description}
                </p>
                <div className="mt-4 pt-3 border-t border-surface-container flex items-center justify-between w-full">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                    {exp.locations}
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-secondary opacity-70 group-hover:translate-x-0.5 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
