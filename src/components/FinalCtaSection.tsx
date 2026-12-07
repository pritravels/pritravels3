import React from 'react';

interface FinalCtaSectionProps {
  onExploreTours: () => void;
  onOpenPlanModal: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onExploreTours,
  onOpenPlanModal,
}) => {
  return (
    <section
      id="contact"
      className="w-full relative py-space-xl bg-primary text-surface-bright overflow-hidden"
    >
      {/* Atmospheric Ambient Elements */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary-container/80 to-primary" />
      <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-container text-primary-fixed-dim font-label-sm text-label-sm uppercase tracking-widest mb-6">
          <span>✦ Bespoke Island Expeditions</span>
        </div>

        <h2 className="font-display-hero text-headline-lg md:text-display-hero font-normal tracking-tight text-surface-bright max-w-3xl leading-tight [text-wrap:balance]">
          Ready to Discover{' '}
          <span className="italic text-primary-fixed-dim font-display-hero md:text-display-hero">
            Sri Lanka?
          </span>
        </h2>

        <p className="mt-6 font-body-lg text-body-lg text-surface-container-high max-w-xl font-light leading-relaxed">
          Your unforgettable Sri Lankan journey starts here. Connect with our dedicated Colombo concierge to start crafting your bespoke escape.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreTours}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold shadow-xl hover:bg-tertiary-fixed-dim hover:scale-105 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Explore All Tours</span>
            <span className="material-symbols-outlined ml-2 text-[18px]">arrow_forward</span>
          </button>
          <button
            type="button"
            onClick={onOpenPlanModal}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-surface-container-lowest/15 text-surface-bright font-label-lg text-label-lg font-semibold hover:bg-surface-container-lowest/25 transition-all shadow-md cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined mr-2 text-[18px]">edit_calendar</span>
            <span>Request Custom Quote</span>
          </button>
          <a
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary-container text-surface-bright font-label-lg text-label-lg hover:bg-secondary hover:text-on-secondary transition-all shadow-md whitespace-nowrap"
            href="https://wa.me/94743802818"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined mr-2 text-[18px]">chat</span>
            <span>Contact via WhatsApp</span>
          </a>
        </div>

        {/* Trust Bar Proof Points */}
        <div className="mt-16 pt-8 border-t border-primary-container/60 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-secondary-fixed text-2xl mb-1">
              verified
            </span>
            <span className="font-label-md text-label-md text-surface-bright font-semibold">
              SLTDA Licensed
            </span>
            <span className="text-body-sm text-surface-container-high">
              Official Ceylon Operator
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-secondary-fixed text-2xl mb-1">
              reviews
            </span>
            <span className="font-label-md text-label-md text-surface-bright font-semibold">
              4.9 / 5 Rating
            </span>
            <span className="text-body-sm text-surface-container-high">
              TripAdvisor Excellence
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-secondary-fixed text-2xl mb-1">
              brush
            </span>
            <span className="font-label-md text-label-md text-surface-bright font-semibold">
              100% Tailor-Made
            </span>
            <span className="text-body-sm text-surface-container-high">
              Engineered Around You
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-secondary-fixed text-2xl mb-1">
              event_available
            </span>
            <span className="font-label-md text-label-md text-surface-bright font-semibold">
              Flexible Booking
            </span>
            <span className="text-body-sm text-surface-container-high">
              Free Cancellation Policy
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
