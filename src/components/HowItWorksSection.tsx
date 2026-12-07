import React from 'react';

const STEPS = [
  {
    number: '01',
    title: 'Share Your Vision',
    description:
      'Tell us your travel window, passions (wildlife, architecture, quiet rest), and preferred accommodation style.',
    icon: 'edit_note',
    meta: 'Takes 2 minutes online',
  },
  {
    number: '02',
    title: 'Custom Proposal',
    description:
      'Within 24 hours, our local designers craft a day-by-day luxury route complete with boutique villa choices.',
    icon: 'draw',
    meta: 'Unlimited free revisions',
  },
  {
    number: '03',
    title: 'Confirm & Relax',
    description:
      'Lock in dates with a transparent deposit. Your dedicated licensed chauffeur and private luxury vehicle are reserved.',
    icon: 'shield_with_heart',
    meta: '100% Protected payments',
  },
  {
    number: '04',
    title: 'Experience Sri Lanka',
    description:
      'Touch down in Colombo with fast-track VIP airport greeting, seamless cold drinks, and 24/7 dedicated concierge care.',
    icon: 'luggage',
    meta: 'Zero-stress travel',
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="w-full py-space-xl bg-surface relative">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
            <span>The Seamless Journey</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
            How We Plan Your Ceylon Escape
          </h2>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            Four effortless steps from initial inspiration to stepping into your private chauffeur vehicle in Colombo.
          </p>
        </div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-surface-container-low p-8 rounded-2xl flex flex-col relative group hover:bg-surface-container-lowest transition-colors shadow-sm"
            >
              <span className="font-headline-lg text-headline-lg text-secondary/40 font-bold mb-4 tabular-nums">
                {step.number}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-2">
                {step.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed flex-1">
                {step.description}
              </p>
              <div className="mt-6 pt-4 flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-secondary text-[16px]">
                  {step.icon}
                </span>
                <span>{step.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
