import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

export interface SearchCriteria {
  region: 'all' | 'highlands' | 'coast' | 'triangle' | 'wildlife';
  travelWindow: string;
  guests: string;
  experience: 'bespoke' | 'safari' | 'honeymoon' | 'heritage';
}

interface HeroSectionProps {
  onExploreTours: () => void;
  onPlanTrip: () => void;
  onSearchJourneys: (criteria: SearchCriteria) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreTours,
  onPlanTrip,
  onSearchJourneys,
}) => {
  const [region, setRegion] = useState<SearchCriteria['region']>('all');
  const [travelWindow, setTravelWindow] = useState('Flexible (2026)');
  const [guests, setGuests] = useState('2 Adults (Private SUV)');
  const [experience, setExperience] = useState<SearchCriteria['experience']>('bespoke');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchJourneys({
      region,
      travelWindow,
      guests,
      experience,
    });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[92vh] flex flex-col justify-between -mt-20 overflow-hidden bg-primary"
    >
      {/* Atmospheric Background Image */}
      <ResilientImage
        src={BRAND_ASSETS.heroElla}
        alt="Nine Arch Bridge and emerald tea highlands of Ella, Sri Lanka at golden sunrise"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out scale-105"
      />
      {/* Multi-layered Atmospheric Scrims */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/75 via-primary/30 to-primary/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-95 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-tertiary-fixed/20 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-36 md:pt-44 pb-16 flex flex-col items-center text-center">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-lowest/20 backdrop-blur-md text-surface-bright mb-6 shadow-sm">
          <span className="text-tertiary-fixed-dim text-sm">✦</span>
          <span className="font-label-sm text-label-sm tracking-[0.2em] uppercase text-surface-bright">
            LUXURY &amp; BESPOKE CEYLON EXPEDITIONS
          </span>
        </div>

        {/* Main Display Headline */}
        <h1 className="font-display-hero text-display-hero md:text-[68px] md:leading-[1.1] text-surface-bright max-w-4xl tracking-tight font-normal drop-shadow-sm [text-wrap:balance]">
          Discover Sri Lanka,{' '}
          <span className="italic font-display-hero md:text-[68px] md:leading-[1.1] text-primary-fixed-dim">
            Your Way.
          </span>
        </h1>

        {/* Supporting Editorial Copy */}
        <p className="mt-6 font-body-lg text-body-lg text-surface-container-high max-w-2xl font-light leading-relaxed">
          Experience breathtaking landscapes, sacred UNESCO sanctuaries, untamed safari wilderness, and authentic island warmth with PRI Travels.
        </p>

        {/* Primary & Ghost Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreTours}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold shadow-xl hover:bg-tertiary-fixed-dim hover:scale-105 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Explore Tours</span>
            <span className="material-symbols-outlined ml-2 text-[18px]">arrow_forward</span>
          </button>
          <button
            type="button"
            onClick={onPlanTrip}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-surface-container-lowest/15 backdrop-blur-md text-surface-bright font-label-lg text-label-lg hover:bg-surface-container-lowest/25 transition-all cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined mr-2 text-[18px]">tune</span>
            <span>Plan My Trip</span>
          </button>
        </div>
      </div>

      {/* Floating Booking & Curated Search Panel */}
      <div className="relative z-20 max-w-[1240px] mx-auto w-full px-margin md:px-margin-tablet lg:px-margin-desktop pb-8 md:pb-12">
        <div className="bg-surface-container-lowest/95 backdrop-blur-2xl rounded-2xl md:rounded-full p-3 md:p-3.5 shadow-2xl">
          <form
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center"
            onSubmit={handleSubmit}
          >
            {/* Field 1: Destination */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl md:rounded-full bg-surface-container-low hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-secondary text-[22px]">explore</span>
              <div className="flex flex-col text-left min-w-0 flex-1">
                <label
                  htmlFor="hero-region"
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold"
                >
                  Region
                </label>
                <select
                  id="hero-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as SearchCriteria['region'])}
                  className="bg-transparent font-label-md text-label-md text-on-surface focus:outline-none cursor-pointer truncate font-semibold"
                >
                  <option value="all">All Sri Lanka</option>
                  <option value="highlands">Central Highlands &amp; Ella</option>
                  <option value="coast">Southern &amp; Wild Coast</option>
                  <option value="triangle">Cultural Triangle</option>
                  <option value="wildlife">Safari &amp; National Parks</option>
                </select>
              </div>
            </div>

            {/* Field 2: Travel Dates */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl md:rounded-full bg-surface-container-low hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-secondary text-[22px]">calendar_month</span>
              <div className="flex flex-col text-left min-w-0 flex-1">
                <label
                  htmlFor="hero-when"
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold"
                >
                  When
                </label>
                <input
                  id="hero-when"
                  type="text"
                  value={travelWindow}
                  onChange={(e) => setTravelWindow(e.target.value)}
                  placeholder="Select Travel Dates"
                  className="bg-transparent font-label-md text-label-md text-on-surface focus:outline-none placeholder:text-on-surface-variant truncate font-semibold"
                />
              </div>
            </div>

            {/* Field 3: Guests */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl md:rounded-full bg-surface-container-low hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-secondary text-[22px]">group</span>
              <div className="flex flex-col text-left min-w-0 flex-1">
                <label
                  htmlFor="hero-guests"
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold"
                >
                  Guests
                </label>
                <select
                  id="hero-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="bg-transparent font-label-md text-label-md text-on-surface focus:outline-none cursor-pointer truncate font-semibold"
                >
                  <option value="2 Adults (Private SUV)">2 Adults (Private SUV)</option>
                  <option value="Solo Traveler (Chauffeur)">Solo Traveler (Chauffeur)</option>
                  <option value="Family (Luxury Van, 4+)">Family (Luxury Van, 4+)</option>
                  <option value="Private Party (6-12 Pax)">Private Party (6-12 Pax)</option>
                </select>
              </div>
            </div>

            {/* Field 4: Tour Focus */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl md:rounded-full bg-surface-container-low hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-secondary text-[22px]">spa</span>
              <div className="flex flex-col text-left min-w-0 flex-1">
                <label
                  htmlFor="hero-experience"
                  className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold"
                >
                  Experience
                </label>
                <select
                  id="hero-experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value as SearchCriteria['experience'])}
                  className="bg-transparent font-label-md text-label-md text-on-surface focus:outline-none cursor-pointer truncate font-semibold"
                >
                  <option value="bespoke">Private Bespoke</option>
                  <option value="safari">Wildlife &amp; Safari</option>
                  <option value="honeymoon">Honeymoon Romance</option>
                  <option value="heritage">Heritage &amp; Architecture</option>
                </select>
              </div>
            </div>

            {/* Field 5: Action Button */}
            <button
              type="submit"
              className="w-full h-full py-3.5 px-6 rounded-xl md:rounded-full bg-primary hover:bg-primary-container text-surface-bright font-label-lg text-label-lg font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Find Journeys</span>
              <span className="material-symbols-outlined text-[18px]">search</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
