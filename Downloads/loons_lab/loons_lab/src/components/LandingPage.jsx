/**
 * LandingPage.jsx — Public-facing reporting portal
 * Replicates the hero section and four feature cards:
 * Anonymous, Encrypted, Multi-Agency Tracking, 24/7 Support
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Network,
  Headphones,
  ArrowRight,
  Search,
  Building2,
  CheckCircle2,
  Fingerprint,
} from 'lucide-react';
import { t } from '../i18n';

/** Feature card data factory keyed by language */
function getFeatures(lang) {
  return [
    {
      id: 'anonymous',
      icon: Fingerprint,
      title: t(lang, 'feature_anonymous_title'),
      desc: t(lang, 'feature_anonymous_desc'),
      gradient: 'from-safe-teal/20 to-safe-teal/5',
      iconBg: 'bg-safe-teal/15',
      iconColor: 'text-safe-teal',
      borderHover: 'hover:border-safe-teal/40',
    },
    {
      id: 'encrypted',
      icon: Lock,
      title: t(lang, 'feature_encrypted_title'),
      desc: t(lang, 'feature_encrypted_desc'),
      gradient: 'from-trust-blue/20 to-trust-blue/5',
      iconBg: 'bg-trust-blue/15',
      iconColor: 'text-trust-blue',
      borderHover: 'hover:border-trust-blue/40',
    },
    {
      id: 'tracking',
      icon: Network,
      title: t(lang, 'feature_tracking_title'),
      desc: t(lang, 'feature_tracking_desc'),
      gradient: 'from-purple-accent/20 to-purple-accent/5',
      iconBg: 'bg-purple-accent/15',
      iconColor: 'text-purple-accent',
      borderHover: 'hover:border-purple-accent/40',
    },
    {
      id: 'support',
      icon: Headphones,
      title: t(lang, 'feature_support_title'),
      desc: t(lang, 'feature_support_desc'),
      gradient: 'from-amber-warn/20 to-amber-warn/5',
      iconBg: 'bg-amber-warn/15',
      iconColor: 'text-amber-warn',
      borderHover: 'hover:border-amber-warn/40',
    },
  ];
}

export default function LandingPage({ lang }) {
  const features = getFeatures(lang);

  return (
    <div className="animate-fade-in">
      {/* ============================================================
          Hero Section
          ============================================================ */}
      <section
        id="hero-section"
        className="relative overflow-hidden"
      >
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-safe-teal/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-trust-blue/5 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-accent/3 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16 sm:pb-20">
          <div className="text-center max-w-3xl mx-auto">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-safe-teal/10 border border-safe-teal/20 text-safe-teal text-xs font-medium mb-8 animate-fade-in-up">
              <ShieldCheck className="w-4 h-4" />
              <span>{t(lang, 'trust_secure')}</span>
            </div>

            <h2
              className="hero-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6 animate-fade-in-up"
              style={{ animationDelay: '0.1s' }}
            >
              {t(lang, 'hero_heading')}
            </h2>

            <p
              className="text-slate-400 text-base sm:text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl mx-auto animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              {t(lang, 'hero_subheading')}
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.3s' }}
            >
              <Link
                to="/report"
                id="hero-cta-report"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-safe-teal to-safe-teal-dark text-white px-8 py-3.5 rounded-xl font-semibold text-base shadow-lg hover:shadow-glow-teal transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {t(lang, 'hero_cta')}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/track"
                id="hero-cta-track"
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 hover:border-white/20 px-8 py-3.5 rounded-xl font-semibold text-base transition-all"
              >
                <Search className="w-5 h-5" />
                {t(lang, 'hero_cta_secondary')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          Feature Cards Grid
          ============================================================ */}
      <section id="features-section" className="relative py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  id={`feature-card-${feature.id}`}
                  className={`feature-card bg-navy-800/80 rounded-[var(--radius-card)] p-6 sm:p-7 animate-fade-in-up ${feature.borderHover}`}
                  style={{ animationDelay: `${0.1 * (index + 1)}s` }}
                >
                  {/* Icon */}
                  <div
                    className={`card-icon w-14 h-14 ${feature.iconBg} rounded-2xl flex items-center justify-center mb-5`}
                  >
                    <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-bold text-lg mb-2.5 tracking-tight">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          Trust / Agency Bar
          ============================================================ */}
      <section id="trust-section" className="pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-2xl p-8 sm:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-trust-blue/15 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-trust-blue" />
                </div>
                <p className="text-white font-semibold text-sm">{t(lang, 'trust_agencies')}</p>
                <p className="text-slate-500 text-xs">Police CWB · CCID · NCPA · MoWCA · SLCERT</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-safe-teal/15 rounded-xl flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-safe-teal" />
                </div>
                <p className="text-white font-semibold text-sm">{t(lang, 'trust_secure')}</p>
                <p className="text-slate-500 text-xs">End-to-end encryption • Zero-knowledge architecture</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-purple-accent/15 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-purple-accent" />
                </div>
                <p className="text-white font-semibold text-sm">{t(lang, 'trust_cases')}</p>
                <p className="text-slate-500 text-xs">Successful case resolutions nationwide</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
