import React from 'react';
import { BRAND_ASSETS } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="w-full py-space-xl bg-surface">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 font-label-sm text-label-sm tracking-widest uppercase text-secondary font-bold mb-3">
              <span>Unfiltered Traveler Voices</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">
              Memories Made in Ceylon
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex text-on-tertiary-container" aria-hidden="true">
              {[...Array(5)].map((_, idx) => (
                <span
                  key={idx}
                  className="material-symbols-outlined material-symbols-filled text-[20px]"
                >
                  star
                </span>
              ))}
            </div>
            <span className="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">
              4.95 / 5.0
            </span>
            <span className="text-body-sm text-on-surface-variant font-medium">
              (280+ Verified Reviews)
            </span>
          </div>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Review 1 */}
          <article className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex text-on-tertiary-container mb-4" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined material-symbols-filled text-[18px]"
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="font-body-md text-body-md text-on-surface leading-relaxed mb-6 italic">
                “PRI Travels made our Sri Lankan journey completely unforgettable. Everything was flawlessly organized, from airport pickup in Colombo to our final sunset in Galle. The tea plantation bungalow in Hatton felt like something out of a classic colonial novel.”
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-surface-container">
              <ResilientImage
                alt="Elena Rostova headshot"
                src={BRAND_ASSETS.profileAvatar}
                fallbackIcon="person"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-label-lg text-label-lg text-primary font-bold">
                  Elena Rostova
                </h3>
                <span className="text-body-sm text-on-surface-variant">
                  Zurich, Switzerland · 10-Day Custom Trip
                </span>
              </div>
            </div>
          </article>

          {/* Review 2 */}
          <article className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex text-on-tertiary-container mb-4" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined material-symbols-filled text-[18px]"
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="font-body-md text-body-md text-on-surface leading-relaxed mb-6 italic">
                “Our chauffeur guide Dinesh felt like family within hours. Navigating the mountain passes to Ella with two kids was seamless, and spotting three leopards in Yala was pure magic. We will never use anyone else in Sri Lanka.”
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-surface-container">
              <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-lg">
                MV
              </div>
              <div>
                <h3 className="font-label-lg text-label-lg text-primary font-bold">
                  Marcus &amp; Sarah Vance
                </h3>
                <span className="text-body-sm text-on-surface-variant">
                  Melbourne, Australia · Wild Sri Lanka Safari
                </span>
              </div>
            </div>
          </article>

          {/* Review 3 */}
          <article className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex text-on-tertiary-container mb-4" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined material-symbols-filled text-[18px]"
                  >
                    star
                  </span>
                ))}
              </div>
              <p className="font-body-md text-body-md text-on-surface leading-relaxed mb-6 italic">
                “The bespoke boutique villas they booked blew us away. Seamless WhatsApp concierge communication whenever we wanted to change lunch plans or add a private surf instructor. World-class island execution.”
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-surface-container">
              <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-bold text-lg">
                DC
              </div>
              <div>
                <h3 className="font-label-lg text-label-lg text-primary font-bold">
                  David Chen
                </h3>
                <span className="text-body-sm text-on-surface-variant">
                  Singapore · 7-Day Coastal Highlights
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
