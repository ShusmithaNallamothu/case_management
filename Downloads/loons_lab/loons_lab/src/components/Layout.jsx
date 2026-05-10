/**
 * Layout.jsx — Main layout wrapper
 * Contains the Navigation bar and the Red SOS Alert Banner.
 * Implements the "Quick Exit" safety mechanism.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Shield,
  Phone,
  AlertTriangle,
  Menu,
  X,
  Globe,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { t } from '../i18n';

/**
 * Quick Exit — immediately navigates the user to a neutral website.
 * Uses window.location.replace to avoid leaving NCMP in browser history.
 */
function quickExit() {
  // Replace current history entry so the back button won't return here
  window.location.replace('https://www.google.com/');
}

export default function Layout({ children, lang, setLang }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll for navbar glass effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut: Escape key triggers Quick Exit
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') quickExit();
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const languages = [
    { code: 'en', label: 'English', native: 'EN' },
    { code: 'si', label: 'සිංහල', native: 'SI' },
    { code: 'ta', label: 'தமிழ்', native: 'TA' },
  ];

  const navLinks = [
    { path: '/', label: t(lang, 'nav_home') },
    { path: '/report', label: t(lang, 'nav_report') },
    { path: '/track', label: t(lang, 'nav_track') },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* ============================================================
          SOS Emergency Alert Banner
          ============================================================ */}
      <div
        id="sos-banner"
        className="bg-sos-red animate-slide-in-down relative overflow-hidden"
        role="alert"
        aria-label="Emergency contact information"
      >
        {/* Subtle animated stripe overlay */}
        <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-transparent via-white to-transparent animate-shimmer pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3 relative z-10">
          <AlertTriangle className="w-5 h-5 text-white animate-sos-pulse flex-shrink-0" />
          <div className="flex items-center gap-2 flex-wrap justify-center text-center">
            <span className="text-white font-semibold text-sm md:text-base">
              {t(lang, 'sos_title')}
            </span>
            <span className="hidden sm:inline text-red-200 text-xs md:text-sm">
              — {t(lang, 'sos_subtitle')}
            </span>
          </div>
          <a
            href="tel:1919"
            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-full text-xs font-medium transition-colors ml-2 flex-shrink-0"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>1919</span>
          </a>
        </div>
      </div>

      {/* ============================================================
          Navigation Bar
          ============================================================ */}
      <nav
        id="main-nav"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass shadow-elevated'
            : 'bg-navy-900/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo / Brand */}
            <Link
              to="/"
              className="flex items-center gap-3 group"
              id="nav-logo"
            >
              <div className="w-9 h-9 bg-gradient-to-br from-safe-teal to-trust-blue rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-glow-teal transition-shadow">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-white font-bold text-base leading-tight tracking-tight">
                  NCMP
                </h1>
                <p className="text-slate-400 text-[10px] leading-tight font-medium tracking-wider uppercase">
                  National Case Management
                </p>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  id={`nav-link-${link.path.replace('/', '') || 'home'}`}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-safe-teal/15 text-safe-teal'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Side Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Switcher */}
              <div className="relative" id="lang-switcher">
                <button
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="flex items-center gap-1.5 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-white/5 transition-colors text-sm"
                  aria-label="Change language"
                  aria-expanded={langDropdownOpen}
                >
                  <Globe className="w-4 h-4" />
                  <span className="font-medium">{t(lang, 'lang_label')}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {langDropdownOpen && (
                  <>
                    {/* Backdrop to close dropdown */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setLangDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-44 glass rounded-xl shadow-elevated z-50 py-1.5 animate-fade-in">
                      {languages.map((l) => (
                        <button
                          key={l.code}
                          onClick={() => {
                            setLang(l.code);
                            setLangDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                            lang === l.code
                              ? 'text-safe-teal bg-safe-teal/10'
                              : 'text-slate-300 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span>{l.label}</span>
                          <span className="text-xs font-mono opacity-50">{l.native}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Quick Exit Button */}
              <button
                id="quick-exit-btn"
                onClick={quickExit}
                className="quick-exit-btn bg-sos-red hover:bg-sos-red-glow text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5"
                aria-label="Quick Exit — immediately leave this website"
                title="Press ESC to exit quickly"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">{t(lang, 'nav_quick_exit')}</span>
                <span className="sm:hidden">EXIT</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-slate-300 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass border-t border-white/5 animate-fade-in" id="mobile-menu">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'bg-safe-teal/15 text-safe-teal'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* ============================================================
          Main Content
          ============================================================ */}
      <main className="flex-1">{children}</main>

      {/* ============================================================
          Footer
          ============================================================ */}
      <footer
        id="site-footer"
        className="border-t border-white/5 bg-navy-900/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-safe-teal to-trust-blue rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <p className="text-slate-500 text-sm">
                {t(lang, 'footer_text')}
              </p>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors">
                {t(lang, 'footer_privacy')}
              </a>
              <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors">
                {t(lang, 'footer_terms')}
              </a>
              <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors">
                {t(lang, 'footer_accessibility')}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
