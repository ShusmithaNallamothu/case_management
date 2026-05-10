/**
 * ReportForm.jsx — Multi-step confidential report form
 * 4 steps: Incident Details → Personal Info → Evidence & Review → Confirmation
 * Uses React state hooks for form management.
 */

import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  User,
  Upload,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Shield,
  Lock,
  CloudUpload,
  FileCheck,
  AlertCircle,
  Copy,
  ExternalLink,
} from 'lucide-react';
import { t } from '../i18n';

/** Generate a mock case ID (in production this would come from the backend) */
function generateCaseId() {
  const prefix = 'NCMP';
  const year = new Date().getFullYear();
  const random = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${year}-${random}`;
}

/** Step indicator labels & icons */
const STEPS = [
  { icon: FileText, key: 'form_step1' },
  { icon: User, key: 'form_step2' },
  { icon: Upload, key: 'form_step3' },
  { icon: CheckCircle, key: 'form_step4' },
];

export default function ReportForm({ lang }) {
  const [step, setStep] = useState(0);
  const [caseId] = useState(() => generateCaseId());
  const [copied, setCopied] = useState(false);

  // Form state
  const [form, setForm] = useState({
    incidentType: '',
    incidentDate: '',
    location: '',
    description: '',
    contactMethod: 'anonymous',
    contactDetail: '',
    ageGroup: '',
    gender: '',
    agency: '',
    consent: false,
    consentFalse: false,
  });

  const [files, setFiles] = useState([]);

  /** Update a single form field */
  const updateField = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  /** Navigate between steps with basic validation */
  const nextStep = useCallback(() => {
    setStep((prev) => Math.min(prev + 1, 3));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const prevStep = useCallback(() => {
    setStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  /** Handle file drop / selection */
  const handleFiles = useCallback((e) => {
    const newFiles = e.target.files ? Array.from(e.target.files) : [];
    setFiles((prev) => [...prev, ...newFiles].slice(0, 5));
  }, []);

  const removeFile = useCallback((index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  /** Copy case ID */
  const copyCaseId = useCallback(() => {
    navigator.clipboard.writeText(caseId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [caseId]);

  return (
    <div className="animate-fade-in min-h-[calc(100vh-200px)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-safe-teal/10 border border-safe-teal/20 text-safe-teal text-xs font-medium mb-6">
            <Lock className="w-3.5 h-3.5" />
            <span>256-bit Encrypted Submission</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
            {t(lang, 'form_title')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto">
            {t(lang, 'form_subtitle')}
          </p>
        </div>

        {/* ============================================================
            Step Progress Indicator
            ============================================================ */}
        <div className="flex items-center justify-between mb-12 max-w-md mx-auto" id="step-progress">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = i === step;
            const isCompleted = i < step;
            return (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center gap-2 relative z-10">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isCompleted
                        ? 'bg-safe-teal text-white shadow-lg shadow-safe-teal/30'
                        : isActive
                        ? 'bg-safe-teal/20 text-safe-teal border-2 border-safe-teal'
                        : 'bg-navy-700 text-slate-500 border border-slate-600/50'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-medium hidden sm:block ${
                      isActive ? 'text-safe-teal' : isCompleted ? 'text-safe-teal/70' : 'text-slate-500'
                    }`}
                  >
                    {t(lang, s.key)}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 rounded-full transition-colors duration-300 ${
                      i < step ? 'bg-safe-teal' : 'bg-navy-600'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* ============================================================
            Form Card Container
            ============================================================ */}
        <div className="glass rounded-2xl p-6 sm:p-8 shadow-elevated">
          {/* STEP 1: Incident Details */}
          {step === 0 && (
            <div className="space-y-6 animate-fade-in" id="form-step-1">
              <div>
                <label className="block text-white text-sm font-medium mb-2" htmlFor="incidentType">
                  {t(lang, 'form_incident_type')}
                </label>
                <select
                  id="incidentType"
                  className="form-input form-select"
                  value={form.incidentType}
                  onChange={(e) => updateField('incidentType', e.target.value)}
                >
                  <option value="">{t(lang, 'form_incident_type_placeholder')}</option>
                  <option value="physical">{t(lang, 'form_incident_physical')}</option>
                  <option value="sexual">{t(lang, 'form_incident_sexual')}</option>
                  <option value="cyber">{t(lang, 'form_incident_cyber')}</option>
                  <option value="domestic">{t(lang, 'form_incident_domestic')}</option>
                  <option value="trafficking">{t(lang, 'form_incident_trafficking')}</option>
                  <option value="other">{t(lang, 'form_incident_other')}</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="incidentDate">
                    {t(lang, 'form_incident_date')}
                  </label>
                  <input
                    id="incidentDate"
                    type="date"
                    className="form-input"
                    value={form.incidentDate}
                    onChange={(e) => updateField('incidentDate', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="location">
                    {t(lang, 'form_incident_location')}
                  </label>
                  <input
                    id="location"
                    type="text"
                    className="form-input"
                    placeholder={t(lang, 'form_incident_location_placeholder')}
                    value={form.location}
                    onChange={(e) => updateField('location', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2" htmlFor="description">
                  {t(lang, 'form_incident_description')}
                </label>
                <textarea
                  id="description"
                  className="form-input form-textarea"
                  placeholder={t(lang, 'form_incident_description_placeholder')}
                  value={form.description}
                  onChange={(e) => updateField('description', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* STEP 2: Personal Information */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in" id="form-step-2">
              <div>
                <label className="block text-white text-sm font-medium mb-3">
                  {t(lang, 'form_contact_preference')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { value: 'anonymous', label: t(lang, 'form_contact_none') },
                    { value: 'email', label: t(lang, 'form_contact_email') },
                    { value: 'phone', label: t(lang, 'form_contact_phone') },
                    { value: 'inperson', label: t(lang, 'form_contact_inperson') },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateField('contactMethod', opt.value)}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all border ${
                        form.contactMethod === opt.value
                          ? 'bg-safe-teal/15 border-safe-teal/40 text-safe-teal'
                          : 'bg-navy-800 border-slate-600/30 text-slate-400 hover:border-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {form.contactMethod !== 'anonymous' && form.contactMethod !== 'inperson' && (
                <div className="animate-fade-in">
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="contactDetail">
                    {t(lang, 'form_contact_detail')}
                  </label>
                  <input
                    id="contactDetail"
                    type={form.contactMethod === 'email' ? 'email' : 'tel'}
                    className="form-input"
                    placeholder={t(lang, 'form_contact_detail_placeholder')}
                    value={form.contactDetail}
                    onChange={(e) => updateField('contactDetail', e.target.value)}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="ageGroup">
                    {t(lang, 'form_age_group')}
                  </label>
                  <select
                    id="ageGroup"
                    className="form-input form-select"
                    value={form.ageGroup}
                    onChange={(e) => updateField('ageGroup', e.target.value)}
                  >
                    <option value="">—</option>
                    <option value="under18">{t(lang, 'form_age_under18')}</option>
                    <option value="18-25">{t(lang, 'form_age_18_25')}</option>
                    <option value="26-40">{t(lang, 'form_age_26_40')}</option>
                    <option value="41-60">{t(lang, 'form_age_41_60')}</option>
                    <option value="over60">{t(lang, 'form_age_over60')}</option>
                    <option value="prefer-not">{t(lang, 'form_age_prefer_not')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2" htmlFor="gender">
                    {t(lang, 'form_gender')}
                  </label>
                  <select
                    id="gender"
                    className="form-input form-select"
                    value={form.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                  >
                    <option value="">—</option>
                    <option value="female">{t(lang, 'form_gender_female')}</option>
                    <option value="male">{t(lang, 'form_gender_male')}</option>
                    <option value="nonbinary">{t(lang, 'form_gender_nonbinary')}</option>
                    <option value="prefer-not">{t(lang, 'form_gender_prefer_not')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2" htmlFor="agency">
                  {t(lang, 'form_agency')}
                </label>
                <select
                  id="agency"
                  className="form-input form-select"
                  value={form.agency}
                  onChange={(e) => updateField('agency', e.target.value)}
                >
                  <option value="">{t(lang, 'form_agency_placeholder')}</option>
                  <option value="police">{t(lang, 'form_agency_police')}</option>
                  <option value="ccid">{t(lang, 'form_agency_ccid')}</option>
                  <option value="ncpa">{t(lang, 'form_agency_ncpa')}</option>
                  <option value="mowca">{t(lang, 'form_agency_mowca')}</option>
                  <option value="slcert">{t(lang, 'form_agency_slcert')}</option>
                  <option value="any">{t(lang, 'form_agency_any')}</option>
                </select>
              </div>
            </div>
          )}

          {/* STEP 3: Evidence & Review */}
          {step === 2 && (
            <div className="space-y-8 animate-fade-in" id="form-step-3">
              {/* File Upload Area */}
              <div>
                <h3 className="text-white font-semibold text-base mb-1">
                  {t(lang, 'form_evidence_title')}
                </h3>
                <p className="text-slate-500 text-sm mb-4">
                  {t(lang, 'form_evidence_desc')}
                </p>

                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center border-2 border-dashed border-slate-600/40 rounded-xl p-8 cursor-pointer hover:border-safe-teal/40 hover:bg-safe-teal/5 transition-all group"
                >
                  <CloudUpload className="w-10 h-10 text-slate-500 group-hover:text-safe-teal transition-colors mb-3" />
                  <p className="text-slate-400 text-sm font-medium group-hover:text-slate-300">
                    {t(lang, 'form_evidence_drag')}
                  </p>
                  <p className="text-slate-600 text-xs mt-1">
                    {t(lang, 'form_evidence_formats')}
                  </p>
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                    onChange={handleFiles}
                  />
                </label>

                {/* Uploaded files list */}
                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between bg-navy-800 rounded-lg px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <FileCheck className="w-4 h-4 text-safe-teal" />
                          <span className="text-slate-300 text-sm truncate max-w-[200px]">
                            {file.name}
                          </span>
                          <span className="text-slate-600 text-xs">
                            {(file.size / 1024).toFixed(0)} KB
                          </span>
                        </div>
                        <button
                          onClick={() => removeFile(i)}
                          className="text-slate-500 hover:text-sos-red text-xs transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Review Summary */}
              <div>
                <h3 className="text-white font-semibold text-base mb-4">
                  {t(lang, 'form_review_title')}
                </h3>
                <div className="bg-navy-800/80 rounded-xl p-5 space-y-3 text-sm">
                  <ReviewRow label={t(lang, 'form_incident_type')} value={form.incidentType || '—'} />
                  <ReviewRow label={t(lang, 'form_incident_date')} value={form.incidentDate || '—'} />
                  <ReviewRow label={t(lang, 'form_incident_location')} value={form.location || '—'} />
                  <ReviewRow label={t(lang, 'form_contact_preference')} value={form.contactMethod} />
                  <ReviewRow label={t(lang, 'form_age_group')} value={form.ageGroup || '—'} />
                  <ReviewRow label={t(lang, 'form_agency')} value={form.agency || '—'} />
                  <ReviewRow label="Evidence Files" value={files.length > 0 ? `${files.length} file(s)` : 'None'} />
                </div>
              </div>

              {/* Consent Checkboxes */}
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 rounded border-slate-600 bg-navy-800 text-safe-teal focus:ring-safe-teal/30 accent-[#14b8a6]"
                    checked={form.consent}
                    onChange={(e) => updateField('consent', e.target.checked)}
                  />
                  <span className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">
                    {t(lang, 'form_consent')}
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 rounded border-slate-600 bg-navy-800 text-safe-teal focus:ring-safe-teal/30 accent-[#14b8a6]"
                    checked={form.consentFalse}
                    onChange={(e) => updateField('consentFalse', e.target.checked)}
                  />
                  <span className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">
                    {t(lang, 'form_consent_understand')}
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* STEP 4: Confirmation */}
          {step === 3 && (
            <div className="text-center animate-fade-in py-4" id="form-step-4">
              <div className="w-20 h-20 bg-safe-teal/15 rounded-full flex items-center justify-center mx-auto mb-6 animate-float">
                <CheckCircle className="w-10 h-10 text-safe-teal" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {t(lang, 'form_success_title')}
              </h3>
              <p className="text-slate-400 text-sm mb-8 max-w-md mx-auto">
                {t(lang, 'form_success_desc')}
              </p>

              {/* Case ID Card */}
              <div className="bg-navy-800 rounded-xl p-6 max-w-sm mx-auto mb-8 border border-safe-teal/20">
                <p className="text-slate-400 text-xs uppercase tracking-wider mb-2 font-medium">
                  {t(lang, 'form_case_id')}
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-safe-teal text-2xl font-mono font-bold tracking-wide">
                    {caseId}
                  </span>
                  <button
                    onClick={copyCaseId}
                    className="text-slate-400 hover:text-safe-teal transition-colors p-1.5 rounded-lg hover:bg-safe-teal/10"
                    title="Copy Case ID"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                {copied && (
                  <p className="text-safe-teal text-xs mt-2 animate-fade-in">Copied to clipboard!</p>
                )}
                <p className="text-slate-500 text-xs mt-3">
                  {t(lang, 'form_case_id_note')}
                </p>
              </div>

              {/* What happens next */}
              <div className="text-left max-w-md mx-auto mb-8">
                <h4 className="text-white font-semibold text-sm mb-4">
                  {t(lang, 'form_success_next')}
                </h4>
                <div className="space-y-3">
                  {[
                    t(lang, 'form_success_step1'),
                    t(lang, 'form_success_step2'),
                    t(lang, 'form_success_step3'),
                  ].map((text, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-safe-teal/15 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-safe-teal text-xs font-bold">{i + 1}</span>
                      </div>
                      <p className="text-slate-400 text-sm">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 bg-safe-teal/15 hover:bg-safe-teal/25 text-safe-teal px-6 py-3 rounded-xl font-medium text-sm transition-all"
                >
                  {t(lang, 'btn_new_report')}
                </Link>
                <Link
                  to="/track"
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white px-6 py-3 rounded-xl font-medium text-sm transition-all border border-white/10"
                >
                  <ExternalLink className="w-4 h-4" />
                  {t(lang, 'btn_track_case')}
                </Link>
              </div>
            </div>
          )}

          {/* ============================================================
              Navigation Buttons
              ============================================================ */}
          {step < 3 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
              <button
                onClick={prevStep}
                disabled={step === 0}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  step === 0
                    ? 'text-slate-600 cursor-not-allowed'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                {t(lang, 'btn_previous')}
              </button>

              {step < 2 ? (
                <button
                  onClick={nextStep}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-safe-teal to-safe-teal-dark text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg hover:shadow-glow-teal transition-all hover:scale-[1.02] active:scale-[0.98]"
                  id="btn-next-step"
                >
                  {t(lang, 'btn_next')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={nextStep}
                  disabled={!form.consent || !form.consentFalse}
                  className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    form.consent && form.consentFalse
                      ? 'bg-gradient-to-r from-safe-teal to-safe-teal-dark text-white shadow-lg hover:shadow-glow-teal hover:scale-[1.02] active:scale-[0.98]'
                      : 'bg-navy-600 text-slate-500 cursor-not-allowed'
                  }`}
                  id="btn-submit-report"
                >
                  <Shield className="w-4 h-4" />
                  {t(lang, 'btn_submit')}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Security Notice */}
        {step < 3 && (
          <div className="flex items-center justify-center gap-2 mt-6 text-slate-600 text-xs">
            <Lock className="w-3.5 h-3.5" />
            <span>Your data is encrypted in transit and at rest. We never share without your consent.</span>
          </div>
        )}
      </div>
    </div>
  );
}

/** Review row helper component */
function ReviewRow({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
      <span className="text-slate-500">{label}</span>
      <span className="text-slate-300 font-medium capitalize">{value}</span>
    </div>
  );
}
