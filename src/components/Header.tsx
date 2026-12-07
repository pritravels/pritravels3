import React, { useState } from 'react';
import { BRAND_ASSETS, CurrencyCode } from '../data/travelData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activeSection: string;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
  onNavigate: (sectionId: string) => void;
  onOpenPlanModal: () => void;
  onOpenSavedDrawer: () => void;
  savedCount: number;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'tours', label: 'Tours' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'about-us', label: 'About Us' },
  { id: 'travel-guide', label: 'Travel Guide' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  currency,
  onCurrencyChange,
  onNavigate,
  onOpenPlanModal,
  onOpenSavedDrawer,
  savedCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(13,59,46,0.04)]">
      <div className="h-20 max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop flex items-center justify-between gap-space-md">
        {/* Brand Lockup */}
        <div className="flex items-center gap-space-sm flex-shrink-0">
          <ResilientImage
            alt="PRI Travels Logo"
            className="h-8 w-auto object-contain rounded-sm"
            src={BRAND_ASSETS.logo}
            fallbackIcon="eco"
          />
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-lg px-1"
          >
            <span className="font-headline-sm text-headline-sm text-primary tracking-tight font-semibold whitespace-nowrap leading-none">
              PRI Travels
            </span>
            <span className="font-label-sm text-label-sm tracking-widest uppercase text-secondary whitespace-nowrap mt-0.5">
              Ceylon Sanctuary
            </span>
          </a>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-space-xs">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`px-space-sm py-space-xs font-label-lg text-label-lg transition-colors rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-container font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-space-sm flex-shrink-0">
          <a
            className="hidden sm:inline-flex items-center gap-space-xs px-space-sm py-1.5 rounded-full bg-surface-container text-secondary font-label-md text-label-md hover:bg-secondary-container hover:text-on-secondary-container transition-all whitespace-nowrap shrink-0"
            href="https://wa.me/94743802818"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[18px]">chat</span>
            <span>WhatsApp</span>
          </a>

          <div className="relative inline-flex items-center bg-surface-container rounded-full px-2.5 py-1.5">
            <label className="sr-only" htmlFor="currency-select">
              Select Currency
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="appearance-none bg-transparent font-label-sm text-label-sm text-on-surface-variant focus:outline-none cursor-pointer pr-4 font-bold"
            >
              <option value="USD">USD</option>
              <option value="LKR">LKR</option>
              <option value="EUR">EUR</option>
            </select>
            <span className="material-symbols-outlined text-sm text-on-surface-variant pointer-events-none -ml-3.5">
              expand_more
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenPlanModal}
            className="hidden sm:inline-flex items-center justify-center px-space-md py-2.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold shadow-[0_8px_24px_-4px_rgba(224,135,38,0.25)] hover:bg-tertiary-fixed-dim hover:text-on-tertiary-fixed transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Plan Your Trip
          </button>

          <button
            type="button"
            onClick={onOpenSavedDrawer}
            aria-label="Open saved journeys and trip inquiries"
            title="Saved Journeys & Inquiries"
            className="relative flex items-center pl-1 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-full"
          >
            <ResilientImage
              alt="Traveler Profile & Saved Journeys"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-surface-container-high group-hover:ring-secondary transition-all"
              src={BRAND_ASSETS.profileAvatar}
              fallbackIcon="person"
            />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary text-on-secondary text-[10px] font-bold flex items-center justify-center shadow-sm tabular-nums">
                {savedCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="xl:hidden w-10 h-10 rounded-full bg-surface-container text-primary flex items-center justify-center hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-surface-container-high px-margin md:px-margin-tablet py-4 shadow-lg">
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`px-4 py-2.5 rounded-xl font-label-lg text-label-lg transition-colors ${
                    isActive
                      ? 'bg-secondary-container text-on-secondary-container font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-surface-container flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPlanModal();
                }}
                className="flex-1 py-2.5 px-4 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg font-bold text-center cursor-pointer"
              >
                Plan Your Trip
              </button>
              <a
                href="https://wa.me/94743802818"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-full bg-surface-container text-secondary font-label-lg text-label-lg font-semibold inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
