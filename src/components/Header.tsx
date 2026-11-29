import React from 'react';
import { Language, TabId } from '../types/steam';
import { UI_TRANSLATIONS } from '../data/translations';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

const TAB_ORDER: TabId[] = [
  'simulator',
  'pioneers',
  'blueprints',
  'quiz',
  'playground',
  'workstation',
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  language,
  onChangeLanguage,
}) => {
  const t = UI_TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-30 bg-[#0B1320]/95 backdrop-blur border-b border-[#243654]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('simulator')}
          className="text-lg font-bold tracking-tight text-[#F8FAFC] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
        >
          {t.brandName}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="flex items-center gap-4 lg:gap-6 overflow-x-auto no-scrollbar"
        >
          {TAB_ORDER.map((tabId) => {
            const isActive = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => onSelectTab(tabId)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
                  isActive
                    ? 'border-[#F97316] text-[#F8FAFC]'
                    : 'border-transparent text-[#94A3B8] hover:text-[#E2E8F0] hover:border-[#38BDF8]/40'
                }`}
              >
                {t.tabs[tabId]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary language action */}
        <div className="shrink-0">
          <label htmlFor="lang-select" className="sr-only">
            Language
          </label>
          <select
            id="lang-select"
            value={language}
            onChange={(e) => onChangeLanguage(e.target.value as Language)}
            className="bg-[#131F33] text-[#E2E8F0] border border-[#243654] rounded-md px-3 py-1.5 text-sm font-medium focus:outline-none focus:border-[#38BDF8] cursor-pointer"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="or">ଓଡ଼ିଆ (Odia)</option>
          </select>
        </div>
      </div>
    </header>
  );
};
