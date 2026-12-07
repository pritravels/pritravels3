import { useEffect, useMemo, useState } from 'react';
import { CustomTripSection } from './components/CustomTripSection';
import { DestinationsSection } from './components/DestinationsSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection, SearchCriteria } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import {
  ArticleModal,
  DestinationModal,
  ExperienceModal,
  SavedInquiry,
  SavedJourneysDrawer,
  TourDetailModal,
  TripPlannerModal,
} from './components/Modals';
import { ReviewsSection } from './components/ReviewsSection';
import { ToursSection } from './components/ToursSection';
import { TravelGuidesSection } from './components/TravelGuidesSection';
import { WhyTravelSection } from './components/WhyTravelSection';
import {
  CurrencyCode,
  Destination,
  ExperienceItem,
  TOUR_PACKAGES,
  TourCategory,
  TourPackage,
  TravelGuideArticle,
} from './data/travelData';

const SAVED_TOURS_KEY = 'pri_travels_saved_tours_v1';
const SAVED_INQUIRIES_KEY = 'pri_travels_inquiries_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  // Tour filtering & hero search
  const [selectedCategory, setSelectedCategory] =
    useState<TourCategory>('All Expeditions');
  const [searchFilter, setSearchFilter] = useState<SearchCriteria | null>(null);

  // Custom trip designer state
  const [customDays, setCustomDays] = useState(10);
  const [selectedVibeId, setSelectedVibeId] = useState('scenic');
  const [selectedExperienceIds, setSelectedExperienceIds] = useState<string[]>([]);

  // Persistence for user bookmarks & submitted trip inquiries
  const [savedTourIds, setSavedTourIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_TOURS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [inquiries, setInquiries] = useState<SavedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_INQUIRIES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Active modals
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [selectedExperience, setSelectedExperience] =
    useState<ExperienceItem | null>(null);
  const [selectedArticle, setSelectedArticle] =
    useState<TravelGuideArticle | null>(null);
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [planInitialNote, setPlanInitialNote] = useState('');
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_TOURS_KEY, JSON.stringify(savedTourIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedTourIds]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries]);

  // Track active nav section on scroll
  useEffect(() => {
    const sectionIds = [
      'home',
      'about-us',
      'destinations',
      'tours',
      'experiences',
      'travel-guide',
      'contact',
    ];
    const handleScroll = () => {
      const scrollY = window.scrollY + 160;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredTours = useMemo(() => {
    return TOUR_PACKAGES.filter((tour) => {
      const matchesCategory =
        selectedCategory === 'All Expeditions' ||
        tour.categories.includes(selectedCategory);
      if (!matchesCategory) return false;

      if (!searchFilter) return true;
      const matchesRegion =
        searchFilter.region === 'all' ||
        tour.regions.includes(searchFilter.region);
      const matchesExperience =
        searchFilter.experience === 'bespoke' ||
        tour.experienceTags.includes(searchFilter.experience);

      return matchesRegion && matchesExperience;
    });
  }, [selectedCategory, searchFilter]);

  const handleSearchJourneys = (criteria: SearchCriteria) => {
    setSearchFilter(criteria);
    setSelectedCategory('All Expeditions');
    scrollToSection('tours');
  };

  const handleToggleSaveTour = (tourId: string) => {
    setSavedTourIds((prev) =>
      prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
    );
  };

  const handleToggleExperienceInTrip = (expId: string) => {
    setSelectedExperienceIds((prev) =>
      prev.includes(expId) ? prev.filter((id) => id !== expId) : [...prev, expId]
    );
  };

  const handleAddInquiry = (inquiry: SavedInquiry) => {
    setInquiries((prev) => [inquiry, ...prev]);
  };

  const handleOpenPlanWithNote = (note = '') => {
    setPlanInitialNote(note);
    setPlanModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeSection={activeSection}
        currency={currency}
        onCurrencyChange={setCurrency}
        onNavigate={scrollToSection}
        onOpenPlanModal={() => handleOpenPlanWithNote('')}
        onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
        savedCount={savedTourIds.length + inquiries.length}
      />

      <main className="w-full pt-20 bg-surface min-h-[calc(100vh-80px)]">
        <div className="flex flex-col w-full text-on-surface">
          <HeroSection
            onExploreTours={() => scrollToSection('tours')}
            onPlanTrip={() => scrollToSection('custom-trip')}
            onSearchJourneys={handleSearchJourneys}
          />

          <WhyTravelSection />

          <DestinationsSection
            onSelectDestination={(dest) => setSelectedDestination(dest)}
          />

          <ToursSection
            tours={filteredTours}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchFilter={searchFilter}
            onClearSearchFilter={() => setSearchFilter(null)}
            currency={currency}
            savedTourIds={savedTourIds}
            onToggleSaveTour={handleToggleSaveTour}
            onSelectTour={(tour) => setSelectedTour(tour)}
            onOpenPlanModal={() => handleOpenPlanWithNote('')}
          />

          <ExperiencesSection
            selectedExperienceIds={selectedExperienceIds}
            onSelectExperience={(exp) => setSelectedExperience(exp)}
          />

          <HowItWorksSection />

          <CustomTripSection
            days={customDays}
            onDaysChange={setCustomDays}
            selectedVibeId={selectedVibeId}
            onSelectVibe={setSelectedVibeId}
            selectedExperienceIds={selectedExperienceIds}
            onRemoveExperience={(id) =>
              setSelectedExperienceIds((prev) => prev.filter((x) => x !== id))
            }
            currency={currency}
            onBuildMyTrip={() => handleOpenPlanWithNote('')}
          />

          <ReviewsSection />

          <TravelGuidesSection
            onSelectArticle={(article) => setSelectedArticle(article)}
          />

          <FinalCtaSection
            onExploreTours={() => scrollToSection('tours')}
            onOpenPlanModal={() => handleOpenPlanWithNote('')}
          />
        </div>
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectTourById={(id) => {
          const found = TOUR_PACKAGES.find((t) => t.id === id);
          if (found) setSelectedTour(found);
        }}
        onOpenPlanModal={() => handleOpenPlanWithNote('')}
      />

      {/* Interactive Modals */}
      {selectedTour && (
        <TourDetailModal
          tour={selectedTour}
          currency={currency}
          isSaved={savedTourIds.includes(selectedTour.id)}
          onToggleSave={() => handleToggleSaveTour(selectedTour.id)}
          onSubmitInquiry={handleAddInquiry}
          onClose={() => setSelectedTour(null)}
        />
      )}

      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          currency={currency}
          onSelectTour={(tour) => setSelectedTour(tour)}
          onPlanDestinationTrip={(destName) =>
            handleOpenPlanWithNote(`Must-include destination: ${destName}`)
          }
          onClose={() => setSelectedDestination(null)}
        />
      )}

      {selectedExperience && (
        <ExperienceModal
          experience={selectedExperience}
          isAdded={selectedExperienceIds.includes(selectedExperience.id)}
          onToggleAdd={() => handleToggleExperienceInTrip(selectedExperience.id)}
          onClose={() => setSelectedExperience(null)}
        />
      )}

      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onPlanTripFromGuide={(guideTitle) =>
            handleOpenPlanWithNote(`Inspired by guide: ${guideTitle}`)
          }
          onClose={() => setSelectedArticle(null)}
        />
      )}

      {planModalOpen && (
        <TripPlannerModal
          initialDays={customDays}
          initialVibeId={selectedVibeId}
          selectedExperienceIds={selectedExperienceIds}
          initialNote={planInitialNote}
          currency={currency}
          onSubmitInquiry={handleAddInquiry}
          onClose={() => setPlanModalOpen(false)}
        />
      )}

      {savedDrawerOpen && (
        <SavedJourneysDrawer
          savedTourIds={savedTourIds}
          inquiries={inquiries}
          currency={currency}
          onSelectTour={(tour) => setSelectedTour(tour)}
          onRemoveSavedTour={handleToggleSaveTour}
          onRemoveInquiry={(id) =>
            setInquiries((prev) => prev.filter((item) => item.id !== id))
          }
          onOpenPlanModal={() => handleOpenPlanWithNote('')}
          onClose={() => setSavedDrawerOpen(false)}
        />
      )}
    </div>
  );
}
