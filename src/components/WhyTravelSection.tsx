import React from 'react';

export const WhyTravelSection: React.FC = () => {
  return (
    <section id="about-us" className="w-full py-space-xl bg-surface relative">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              <span>The Art of Sri Lankan Hospitality</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Why discerning travelers choose PRI Travels.
            </h2>
          </div>
          <p className="max-w-md font-body-md text-body-md text-on-surface-variant">
            We combine insider Ceylon heritage, private vehicle comfort, and hand-selected tea bungalows to curate unscripted island moments.
          </p>
        </div>

        {/* 5-Card Responsive Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Pillar 1 */}
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">local_florist</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Authentic Ceylon Encounters
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Curated access to secret highland waterfalls, private organic spice estates, and heritage ancestral homes inaccessible to standard coach tours.
              </p>
            </div>
            <div className="mt-8 pt-4 flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-wider font-bold">
              <span>Privileged Access</span>
              <span className="material-symbols-outlined text-[16px]">verified</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">route</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Personalized Itineraries
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Every route is custom-engineered by dedicated local travel designers. Rest, explore, and pause at your own natural pace without rigid time limits.
              </p>
            </div>
            <div className="mt-8 pt-4 flex items-center gap-2 text-on-tertiary-container font-label-sm text-label-sm uppercase tracking-wider font-bold">
              <span>100% Tailored Cadence</span>
              <span className="material-symbols-outlined text-[16px]">edit_calendar</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-full bg-surface-container text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">directions_car</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Private Chauffeur-Guides
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Travel effortlessly in modern climate-controlled premium SUVs and VIP luxury vans with veteran, English-fluent licensed chauffeur storytellers.
              </p>
            </div>
            <div className="mt-8 pt-4 flex items-center gap-2 text-secondary font-label-sm text-label-sm uppercase tracking-wider font-bold">
              <span>SLTDA Certified Fleet</span>
              <span className="material-symbols-outlined text-[16px]">airline_seat_recline_extra</span>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl">cottage</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Curated Stays &amp; Tea Bungalows
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                We exclusively inspect colonial highland tea bungalows, private clifftop ocean villas, and sustainable barefoot-luxury eco sanctuaries.
              </p>
            </div>
            <div className="mt-8 pt-4 flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase tracking-wider font-bold">
              <span>Vetted Heritage Escapes</span>
              <span className="material-symbols-outlined text-[16px]">hotel</span>
            </div>
          </div>

          {/* Pillar 5 (Spanning 2 columns on tablet/desktop for balance) */}
          <div className="bg-primary text-surface-bright p-8 rounded-2xl shadow-md flex flex-col justify-between md:col-span-2 lg:col-span-2 relative overflow-hidden">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-primary-fixed font-label-sm text-label-sm uppercase tracking-wider mb-6">
                <span className="material-symbols-outlined text-[16px]">support_agent</span>
                <span>Always With You</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-surface-bright mb-3">
                Local Travel Concierge 24/7
              </h3>
              <p className="font-body-lg text-body-lg text-surface-container-high max-w-xl leading-relaxed">
                From reservation changes at Galle Fort’s top dining spots to impromptu sea turtle releases on Tangalle beaches, our Colombo &amp; Galle teams are one WhatsApp message away.
              </p>
            </div>
            <div className="mt-8 pt-4 relative z-10 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed-dim">
                  <span className="material-symbols-outlined text-xl">speed</span>
                </span>
                <div>
                  <span className="block font-headline-sm text-headline-sm text-surface-bright tabular-nums">
                    &lt; 15 Mins
                  </span>
                  <span className="text-body-sm text-surface-container-high">
                    Average WhatsApp Response
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed-dim">
                  <span className="material-symbols-outlined text-xl">star</span>
                </span>
                <div>
                  <span className="block font-headline-sm text-headline-sm text-surface-bright tabular-nums">
                    99.4%
                  </span>
                  <span className="text-body-sm text-surface-container-high">
                    Guest Satisfaction Rate
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
