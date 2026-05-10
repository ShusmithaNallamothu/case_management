/**
 * CaseTracker.jsx — Case tracking dashboard view
 * Allows users to look up their case status using a Case ID.
 * Displays a mock case timeline with multi-agency tracking.
 */

import React, { useState, useCallback } from 'react';
import {
  Search,
  Shield,
  Clock,
  CheckCircle,
  AlertCircle,
  Building2,
  ArrowRight,
  FileSearch,
  Activity,
  Eye,
  MessageSquare,
  ChevronRight,
} from 'lucide-react';
import { t } from '../i18n';

/** Mock case data for demo purposes */
const MOCK_CASE = {
  id: 'NCMP-2026-483291',
  status: 'in-progress',
  statusLabel: 'Under Investigation',
  agency: 'Sri Lanka Police — CWB',
  type: 'Cyber Harassment / TFGBV',
  filed: '2026-05-01',
  lastUpdate: '2026-05-08',
  timeline: [
    {
      date: '2026-05-01',
      time: '10:32 AM',
      title: 'Report Submitted',
      desc: 'Confidential report received and encrypted.',
      agency: 'NCMP System',
      icon: FileSearch,
      status: 'completed',
    },
    {
      date: '2026-05-02',
      time: '09:15 AM',
      title: 'Case Assigned',
      desc: 'Case assigned to Sri Lanka Police — CWB for primary investigation.',
      agency: 'Police CWB',
      icon: Building2,
      status: 'completed',
    },
    {
      date: '2026-05-03',
      time: '02:45 PM',
      title: 'Digital Evidence Requested',
      desc: 'SLCERT contacted for digital forensic support on cyber evidence.',
      agency: 'SLCERT',
      icon: Activity,
      status: 'completed',
    },
    {
      date: '2026-05-06',
      time: '11:00 AM',
      title: 'Evidence Under Analysis',
      desc: 'Digital evidence being analyzed by CCID cyber crimes unit.',
      agency: 'CCID',
      icon: Eye,
      status: 'completed',
    },
    {
      date: '2026-05-08',
      time: '04:20 PM',
      title: 'Investigation In Progress',
      desc: 'Active investigation ongoing. Further victim statement may be requested.',
      agency: 'Police CWB',
      icon: MessageSquare,
      status: 'active',
    },
  ],
};

export default function CaseTracker({ lang }) {
  const [caseId, setCaseId] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    if (!caseId.trim()) return;

    setLoading(true);
    setNotFound(false);
    setSearchResult(null);

    // Simulate API call
    setTimeout(() => {
      if (caseId.toUpperCase().includes('NCMP')) {
        setSearchResult({ ...MOCK_CASE, id: caseId.toUpperCase() });
      } else {
        setNotFound(true);
      }
      setLoading(false);
    }, 1500);
  }, [caseId]);

  return (
    <div className="animate-fade-in min-h-[calc(100vh-200px)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-trust-blue/10 border border-trust-blue/20 text-trust-blue text-xs font-medium mb-6">
            <Shield className="w-3.5 h-3.5" />
            <span>Secure Case Lookup</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
            {t(lang, 'nav_track')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto">
            Enter your Case ID to view real-time status updates across all assigned agencies.
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-12" id="case-search-form">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                id="case-id-input"
                type="text"
                className="form-input pl-12 py-3.5 text-base"
                placeholder="e.g., NCMP-2026-483291"
                value={caseId}
                onChange={(e) => setCaseId(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-trust-blue to-trust-blue-dark text-white px-6 py-3.5 rounded-[var(--radius-btn)] font-semibold text-sm shadow-lg hover:shadow-trust-blue/30 hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              id="case-search-btn"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-12 h-12 border-3 border-trust-blue/30 border-t-trust-blue rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-400 text-sm">Searching case records...</p>
          </div>
        )}

        {/* Not Found */}
        {notFound && (
          <div className="text-center py-16 animate-fade-in" id="case-not-found">
            <div className="w-16 h-16 bg-sos-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-sos-red" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Case Not Found</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              No case was found with that ID. Please verify your Case ID and try again.
              For testing, use any ID starting with "NCMP".
            </p>
          </div>
        )}

        {/* Case Result */}
        {searchResult && (
          <div className="animate-fade-in-up space-y-6" id="case-result">
            {/* Status Card */}
            <div className="glass rounded-2xl p-6 sm:p-8 shadow-elevated">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wider font-medium mb-1">Case ID</p>
                  <p className="text-white font-mono text-lg font-bold">{searchResult.id}</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-amber-warn/15 rounded-full">
                  <div className="w-2 h-2 bg-amber-warn rounded-full animate-sos-pulse" />
                  <span className="text-amber-warn text-sm font-semibold">{searchResult.statusLabel}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <InfoChip label="Type" value={searchResult.type} />
                <InfoChip label="Lead Agency" value={searchResult.agency} />
                <InfoChip label="Filed" value={searchResult.filed} />
                <InfoChip label="Last Update" value={searchResult.lastUpdate} />
              </div>
            </div>

            {/* Timeline */}
            <div className="glass rounded-2xl p-6 sm:p-8 shadow-elevated">
              <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-trust-blue" />
                Case Timeline
              </h3>

              <div className="space-y-0">
                {searchResult.timeline.map((event, i) => {
                  const Icon = event.icon;
                  const isLast = i === searchResult.timeline.length - 1;
                  return (
                    <div key={i} className="flex gap-4" id={`timeline-event-${i}`}>
                      {/* Timeline line + dot */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            event.status === 'active'
                              ? 'bg-amber-warn/20 border-2 border-amber-warn'
                              : event.status === 'completed'
                              ? 'bg-safe-teal/15 border border-safe-teal/30'
                              : 'bg-navy-700 border border-slate-600/30'
                          }`}
                        >
                          <Icon
                            className={`w-4.5 h-4.5 ${
                              event.status === 'active'
                                ? 'text-amber-warn'
                                : event.status === 'completed'
                                ? 'text-safe-teal'
                                : 'text-slate-500'
                            }`}
                          />
                        </div>
                        {!isLast && (
                          <div
                            className={`w-0.5 flex-1 min-h-[40px] ${
                              event.status === 'completed' ? 'bg-safe-teal/30' : 'bg-navy-600'
                            }`}
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className={`pb-8 ${isLast ? 'pb-0' : ''}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={`font-semibold text-sm ${
                            event.status === 'active' ? 'text-amber-warn' : 'text-white'
                          }`}>
                            {event.title}
                          </h4>
                          {event.status === 'active' && (
                            <span className="text-[10px] bg-amber-warn/20 text-amber-warn px-2 py-0.5 rounded-full font-medium">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <p className="text-slate-400 text-sm mb-1.5">{event.desc}</p>
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                          <span>{event.date}</span>
                          <span>•</span>
                          <span>{event.time}</span>
                          <span>•</span>
                          <span className="text-trust-blue/80">{event.agency}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Agencies Involved */}
            <div className="glass rounded-2xl p-6 sm:p-8 shadow-elevated">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-purple-accent" />
                Agencies Involved
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['Police CWB', 'CCID', 'SLCERT'].map((agency) => (
                  <div
                    key={agency}
                    className="flex items-center gap-3 bg-navy-800/80 rounded-xl px-4 py-3 border border-white/5"
                  >
                    <div className="w-8 h-8 bg-trust-blue/15 rounded-lg flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-trust-blue" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{agency}</p>
                      <p className="text-slate-500 text-xs">Active</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Empty State — When no search has been performed */}
        {!loading && !notFound && !searchResult && (
          <div className="text-center py-16 animate-fade-in" id="case-empty-state">
            <div className="w-20 h-20 bg-navy-700/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileSearch className="w-10 h-10 text-slate-600" />
            </div>
            <h3 className="text-slate-400 font-medium text-base mb-2">Enter your Case ID above</h3>
            <p className="text-slate-600 text-sm max-w-sm mx-auto">
              Your Case ID was provided when you submitted your report. It starts with "NCMP-".
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/** Small info chip for the case status card */
function InfoChip({ label, value }) {
  return (
    <div className="bg-navy-800/60 rounded-xl px-4 py-3">
      <p className="text-slate-500 text-[10px] uppercase tracking-wider font-medium mb-1">{label}</p>
      <p className="text-slate-300 text-xs font-medium leading-snug">{value}</p>
    </div>
  );
}
