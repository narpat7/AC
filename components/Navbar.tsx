
import React, { useState } from 'react';
import { Page } from '../types';

interface NavbarProps {
  activePage: Page;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, isDarkMode, onToggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: Page.Home },
    { label: 'Services', value: Page.Services },
    { label: 'Gallery', value: Page.Gallery },
    { label: 'About', value: Page.About },
    { label: 'Contact', value: Page.Contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-solid border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
            <span className="material-symbols-outlined">ac_unit</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">CoolAir AC Pros</h1>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.value}
              href={`#${item.value}`}
              className={`text-sm font-semibold transition-colors hover:text-primary ${
                activePage === item.value ? 'text-primary' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleDarkMode}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Toggle Dark Mode"
          >
            <span className="material-symbols-outlined">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          
          <a
            href={`#${Page.Contact}`}
            className="hidden sm:flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all active:scale-95"
          >
            Book Now
          </a>

          <button 
            className="md:hidden flex p-2 text-slate-600 dark:text-slate-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-background-dark border-b border-slate-200 dark:border-slate-800 py-4 px-6 animate-in slide-in-from-top">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.value}
                href={`#${item.value}`}
                onClick={() => setIsMenuOpen(false)}
                className={`text-base font-semibold ${
                  activePage === item.value ? 'text-primary' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={`#${Page.Contact}`}
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 w-full flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white"
            >
              Book Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
