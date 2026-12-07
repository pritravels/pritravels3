import React from 'react';
import { BRAND_ASSETS } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectTourById: (tourId: string) => void;
  onOpenPlanModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectTourById,
  onOpenPlanModal,
}) => {
  const handleSectionLink = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="w-full bg-primary text-surface-bright pt-space-xl pb-space-lg border-t border-primary-container/50">
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-lg pb-space-lg">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <ResilientImage
                alt="PRI Travels Logo"
                className="h-8 w-auto object-contain brightness-0 invert"
                src={BRAND_ASSETS.logo}
                fallbackIcon="eco"
              />
              <span className="font-headline-sm text-headline-sm text-surface-container-lowest font-medium tracking-tight">
                PRI Travels
              </span>
            </div>
            <p className="font-display-hero-mobile text-headline-md-mobile text-primary-fixed-dim italic leading-tight">
              Discover Sri Lanka, Your Way.
            </p>
            <p className="font-body-sm text-body-sm text-surface-container-high max-w-sm">
              Handcrafted luxury expeditions, colonial tea bungalow retreats, and private coastal sanctuaries curated for discerning global travelers.
            </p>
            <div className="flex items-center gap-space-xs pt-space-xs">
              <a
                aria-label="WhatsApp Concierge"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed hover:bg-secondary hover:text-on-secondary transition-colors"
                href="https://wa.me/94743802818"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
              </a>
              <a
                aria-label="Email PRI Travels"
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed hover:bg-secondary hover:text-on-secondary transition-colors"
                href="mailto:pritravels@gmail.com"
              >
                <span className="material-symbols-outlined text-[18px]">mail</span>
              </a>
              <button
                type="button"
                aria-label="Plan Custom Journey"
                onClick={onOpenPlanModal}
                className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-primary-fixed hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">explore</span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Quick Links
            </h2>
            <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-surface-container-highest">
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#home"
                  onClick={(e) => handleSectionLink(e, 'home')}
                >
                  Home
                </a>
              </li>
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#destinations"
                  onClick={(e) => handleSectionLink(e, 'destinations')}
                >
                  Destinations
                </a>
              </li>
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#tours"
                  onClick={(e) => handleSectionLink(e, 'tours')}
                >
                  Tours
                </a>
              </li>
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#experiences"
                  onClick={(e) => handleSectionLink(e, 'experiences')}
                >
                  Experiences
                </a>
              </li>
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#about-us"
                  onClick={(e) => handleSectionLink(e, 'about-us')}
                >
                  About Us
                </a>
              </li>
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#contact"
                  onClick={(e) => handleSectionLink(e, 'contact')}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Travel */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Travel
            </h2>
            <ul className="flex flex-col gap-2 font-body-sm text-body-sm text-surface-container-highest">
              <li className="list-none">
                <button
                  type="button"
                  onClick={() => onSelectTourById('sri-lanka-highlights')}
                  className="hover:text-primary-fixed-dim transition-colors text-left cursor-pointer"
                >
                  Sri Lanka Highlights
                </button>
              </li>
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#custom-trip"
                  onClick={(e) => handleSectionLink(e, 'custom-trip')}
                >
                  Custom Trips
                </a>
              </li>
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#about-us"
                  onClick={(e) => handleSectionLink(e, 'about-us')}
                >
                  Private Chauffeur &amp; Transfers
                </a>
              </li>
              <li className="list-none">
                <button
                  type="button"
                  onClick={() => onSelectTourById('island-escape')}
                  className="hover:text-primary-fixed-dim transition-colors text-left cursor-pointer"
                >
                  Luxury Stays
                </button>
              </li>
              <li className="list-none">
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="#travel-guide"
                  onClick={(e) => handleSectionLink(e, 'travel-guide')}
                >
                  Travel Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Concierge */}
          <div className="lg:col-span-3 flex flex-col gap-space-sm">
            <h2 className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
              Contact &amp; Concierge
            </h2>
            <div className="flex flex-col gap-2.5 font-body-sm text-body-sm text-surface-container-highest">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  support_agent
                </span>
                <div>
                  <span className="block font-semibold text-surface-container-lowest">
                    24/7 WhatsApp Concierge
                  </span>
                  <a
                    className="hover:text-primary-fixed-dim transition-colors tabular-nums"
                    href="https://wa.me/94743802818"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +94 743802818
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  call
                </span>
                <span className="tabular-nums">+94 11 234 5678</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  mail
                </span>
                <a
                  className="hover:text-primary-fixed-dim transition-colors"
                  href="mailto:pritravels@gmail.com"
                >
                  pritravels@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim">
                  location_on
                </span>
                <span>Ambalangoda, Galle, Sri Lanka.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Licenses */}
        <div className="pt-space-md border-t border-primary-container/50 flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-space-sm text-xs text-primary-fixed-dim">
            <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[15px]">verified</span>
              SLTDA Licensed Agent (No. TA/2026/041)
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[15px]">shield</span>
              Safe Travels Stamp Certified
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-surface-container-high text-center md:text-right">
            © 2026 PRI Travels (Pvt) Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
